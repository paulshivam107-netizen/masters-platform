"""Programme-aware practice plans; the applicant's answers determine the branches."""
import re

PLAN_VERSION = "resume-led-v2"
FOCUS_TOPICS = {
    "resume": ["education", "experience", "projects", "interests"],
    "behavioural": ["behaviour"],
    "motivation": ["motivation", "contribution"],
    "academics": ["education", "projects"],
    "work": ["experience", "projects", "behaviour"],
}


def make_plan(route, focus):
    # "auto": the stage is inferred from the resume, so use the broad (experienced-style) criteria
    # and a topic order that does not assume work experience.
    return {
        "version": PLAN_VERSION, "focus": focus,
        "priority_topics": FOCUS_TOPICS.get(focus) or (
            ["education", "projects", "behaviour", "motivation", "contribution"] if route == "cat" else
            ["experience", "projects", "behaviour", "motivation", "contribution"] if route == "experienced" else
            ["experience", "education", "projects", "behaviour", "motivation", "contribution"]),
        "max_follow_ups": 2 if focus == "balanced" else 4,
        "criteria": (
            ["understanding of studies/projects", "personal contribution", "reasoning and curiosity", "reflection", "MBA motivation"]
            if route == "cat" else
            ["personal ownership and scope", "judgment and trade-offs", "substantiated outcomes", "learning from setbacks", "career rationale", "contribution to peers"]),
    }


# Someone who cannot or will not elaborate may be moved on at once; a missed phrase only costs one more question.
CANNOT_ELABORATE = re.compile(
    r"\b(do(n't| not) (know|remember|recall)|not sure|no idea|can('t|not) (say|share|discuss|remember|recall)"
    r"|(rather|prefer) not|confidential|skip (this|that|it))\b", re.I)


def next_step(context, transcript):
    plan = context.get("interview_plan") or make_plan(context["route"], context.get("practice_focus", "balanced"))
    depth = 0
    for index in range(len(transcript) - 1, -1, -1):
        turn = transcript[index]
        if turn["role"] != "assistant":
            continue
        if turn.get("kind") not in ("follow_up", "clarification"):
            break
        depth += 1
        previous = transcript[index - 1] if index else None
        if turn.get("anchor_turn_id") and previous and turn["anchor_turn_id"] != previous.get("id"):
            break  # It returned to an earlier answer: that started a new branch.
    covered = list(dict.fromkeys(t["topic"] for t in transcript if t.get("topic")))
    remaining = max(0, context.get("question_limit", 5) - sum(t["role"] == "user" and not t.get("off_topic") for t in transcript))
    stage = next((t["career_stage"] for t in reversed(transcript) if t.get("career_stage", "unclear") != "unclear"), "unclear")
    # Only a question that opened the topic counts: follow-ups about a college event get labelled "education" too.
    studies_due = stage == "student" and plan["focus"] == "balanced" and not any(
        t.get("kind") == "new_topic" and t.get("topic") == "education" for t in transcript)
    uncovered = [topic for topic in plan["priority_topics"] if topic not in covered
                 and not (topic == "experience" and stage == "student")]
    move_on = depth >= plan["max_follow_ups"] or (studies_due and remaining <= 2)
    asked = next((t for t in reversed(transcript) if t["role"] == "assistant"), {})
    answer = next((t["text"] for t in reversed(transcript) if t["role"] == "user"), "")
    # The first answer on a topic always gets a follow-up: told only in the prompt, the model let vague answers go.
    stay = (not move_on and asked.get("kind", "new_topic") == "new_topic"
            and not CANNOT_ELABORATE.search(answer.replace("\u2019", "'")))
    return {**plan, "branch_depth": depth, "covered_topics": covered, "career_stage": stage, "studies_due": studies_due,
            "allowed_topics": ["education"] if studies_due else uncovered or plan["priority_topics"],
            "move_on": move_on, "stay_on_topic": stay,
            # No clarification left either: the allowance is used up, or this is the last chance to ask about studies.
            "new_topic_only": depth > plan["max_follow_ups"] or (studies_due and remaining <= 1),
            "answers_remaining": remaining}
