import json
import unittest
from unittest.mock import Mock, patch
from services import interview_provider as provider
from services.interview_plan import make_plan, next_step


class InterviewPlanTest(unittest.TestCase):
    def test_programme_criteria_and_depth_are_independent_of_exam_or_employer(self):
        self.assertIn("education", make_plan("cat", "balanced")["priority_topics"])
        self.assertIn("experience", make_plan("experienced", "balanced")["priority_topics"])
        self.assertEqual(make_plan("cat", "behavioural")["priority_topics"], ["behaviour"])
        turns = [{"role": "assistant", "id": "q1", "text": "An opening"}]
        for index in range(2):
            turns.extend([{"role": "user", "id": f"a{index+1}", "text": "I compared two approaches."},
                          {"role": "assistant", "id": f"q{index+2}", "text": "A follow-up", "kind": "follow_up", "topic": "projects"}])
        self.assertTrue(next_step({"route": "cat"}, turns)["move_on"])
        self.assertFalse(next_step({"route": "cat", "practice_focus": "resume"}, turns)["move_on"])

    def test_follow_up_must_anchor_to_latest_answer_and_cannot_repeat(self):
        turns = [{"role": "assistant", "id": "q1", "text": "What did you decide?"},
                 {"role": "user", "id": "a1", "text": "I compared two approaches."}]
        answer = {"question": "Why did you compare those two approaches?", "kind": "follow_up", "topic": "projects",
                  "anchor_turn_id": "a1", "anchor_quote": "compared two approaches"}
        with patch.object(provider, "_structured", return_value=(answer, {})) as call:
            self.assertEqual(provider.next_question({"route": "cat"}, turns)[0], {**answer, "conflict": "", "career_stage": "unclear"})
            self.assertEqual(call.call_args.args[1]["next_step"]["branch_depth"], 0)
        for change in [{"anchor_quote": "Managed a large team"}, {"anchor_turn_id": "a2"}, {"question": "What did you decide?"}]:
            with patch.object(provider, "_structured", return_value=({**answer, **change}, {})), self.assertRaises(provider.ProviderFailure):
                provider.next_question({"route": "cat"}, turns)

    def test_exhausted_branch_requires_a_new_topic(self):
        turns = [{"role": "assistant", "id": "q1", "text": "Opening"}]
        for index in range(1, 4):
            turns.append({"role": "user", "id": f"a{index}", "text": "I reviewed the evidence."})
            if index < 3: turns.append({"role": "assistant", "id": f"q{index+1}", "text": f"Follow-up {index}", "kind": "follow_up", "topic": "projects"})
        answer = {"question": "What other evidence did you review?", "kind": "follow_up", "topic": "projects", "anchor_turn_id": "a3", "anchor_quote": "reviewed the evidence"}
        with patch.object(provider, "_structured", return_value=(answer, {})), self.assertRaises(provider.ProviderFailure):
            provider.next_question({"route": "experienced"}, turns)
        answer.update(kind="new_topic", topic="motivation", anchor_turn_id="", anchor_quote="", question="What do you hope to learn in the MBA?")
        with patch.object(provider, "_structured", return_value=(answer, {})):
            self.assertEqual(provider.next_question({"route": "experienced"}, turns)[0]["kind"], "new_topic")

    def test_end_requested_and_new_topic_anchors_are_blanked_not_rejected(self):
        turns = [{"role": "assistant", "id": "q1", "text": "Opening"},
                 {"role": "user", "id": "a1", "text": "I'd like to stop the session now, could I see the feedback?"}]
        for kind in ("end_requested", "new_topic"):
            answer = {"question": "Of course, we will stop here. Thank you.", "kind": kind, "topic": "projects",
                      "anchor_turn_id": "a1", "anchor_quote": "stop the session"}
            with patch.object(provider, "_structured", return_value=(answer, {})):
                result = provider.next_question({"route": "cat"}, turns)[0]
            self.assertEqual((result["kind"], result["anchor_turn_id"], result["anchor_quote"]), (kind, "", ""))
        # The repeat check still applies.
        answer["question"] = "Opening question"
        turns[0]["text"] = "Opening question"
        with patch.object(provider, "_structured", return_value=(answer, {})), self.assertRaises(provider.ProviderFailure):
            provider.next_question({"route": "cat"}, turns)


def exhausted_turns(follow_ups=2):
    turns = [{"role": "assistant", "id": "q1", "text": "Opening"}]
    for index in range(1, follow_ups + 2):
        turns.append({"role": "user", "id": f"a{index}", "text": "I reviewed the evidence."})
        if index <= follow_ups:
            turns.append({"role": "assistant", "id": f"q{index+1}", "text": f"Follow-up {index}", "kind": "follow_up", "topic": "projects"})
    return turns


class NextQuestionRequestTest(unittest.TestCase):
    """The request itself must make an exhausted branch impossible to continue."""

    def sent(self, turns, output):
        response = Mock()
        response.json.return_value = {"status": "completed", "usage": {"input_tokens": 10, "output_tokens": 5},
                                      "output": [{"type": "message", "content": [{"type": "output_text", "text": json.dumps(output)}]}]}
        with patch.object(provider, "_post", return_value=response) as post:
            result = provider.next_question({"route": "cat"}, turns)
        return post.call_args.kwargs["json"], result

    def test_exhausted_branch_schema_only_allows_new_topic(self):
        output = {"question": "What do you hope to learn in the MBA?", "kind": "new_topic", "topic": "motivation",
                  "anchor_turn_id": "", "anchor_quote": ""}
        body, (result, _) = self.sent(exhausted_turns(), output)
        schema = body["text"]["format"]["schema"]
        self.assertTrue(body["text"]["format"]["strict"])
        # A follow-up is impossible; a clarification may only target the latest answer (a3).
        self.assertEqual(schema["properties"]["kind"]["enum"], ["new_topic", "clarification", "off_topic"])
        self.assertEqual(schema["properties"]["anchor_turn_id"]["enum"], ["", "a3"])
        self.assertEqual(list(schema["properties"])[0], "conflict")
        self.assertEqual(schema["required"], list(schema["properties"]))
        # The model writes fields in order: a question written before its topic stayed on the old story.
        fields = list(schema["properties"])
        self.assertLess(max(fields.index("kind"), fields.index("topic")), fields.index("question"))
        self.assertIn("move_on is TRUE", body["instructions"])
        self.assertNotIn("Go one topic deep", body["instructions"])
        self.assertEqual(result["kind"], "new_topic")

    def test_open_branch_schema_allows_follow_ups(self):
        turns = exhausted_turns(follow_ups=1)
        output = {"question": "What evidence did you weigh most?", "kind": "follow_up", "topic": "projects",
                  "anchor_turn_id": "a2", "anchor_quote": "reviewed the evidence"}
        body, (result, _) = self.sent(turns, output)
        self.assertEqual(set(body["text"]["format"]["schema"]["properties"]["kind"]["enum"]),
                         {"follow_up", "clarification", "new_topic", "off_topic"})
        self.assertNotIn("move_on is TRUE", body["instructions"])
        self.assertEqual(result["kind"], "follow_up")

    def test_schema_variant_does_not_mutate_the_shared_schema(self):
        self.sent(exhausted_turns(), {"question": "What do you hope to learn in the MBA?", "kind": "new_topic",
                                      "topic": "motivation", "anchor_turn_id": "", "anchor_quote": ""})
        from interview_schemas import NextQuestion
        self.assertEqual(len(NextQuestion.model_json_schema()["properties"]["kind"]["enum"]), 5)


def answered(*answers):
    turns = [{"role": "assistant", "id": "q1", "text": "Opening"}]
    for index, text in enumerate(answers, 1):
        turns.append({"role": "user", "id": f"a{index}", "text": text})
        if index < len(answers):
            turns.append({"role": "assistant", "id": f"q{index+1}", "text": f"Question {index}", "kind": "new_topic", "topic": "projects"})
    return turns


class AnchorRulesTest(unittest.TestCase):
    """v6: a clarification probes the latest answer; a follow-up may return to any earlier answer."""
    TURNS = answered("I led the vendor migration across three plants.", "I can't share the volumes; they're confidential.")

    def check(self, **change):
        result = {"question": "How did you sequence the migration across the plants?", "kind": "follow_up",
                  "topic": "projects", "anchor_turn_id": "a1", "anchor_quote": "led the vendor migration", **change}
        return provider._check_next_question(result, {"next_step": next_step({"route": "cat"}, self.TURNS)}, self.TURNS)

    def test_follow_up_may_anchor_to_an_earlier_answer(self):
        self.assertEqual(self.check()["anchor_turn_id"], "a1")
        self.assertEqual(self.check(anchor_quote="LED the vendor migration.")["anchor_quote"], "led the vendor migration")

    def test_clarification_must_anchor_to_the_latest_answer(self):
        with self.assertRaises(provider.ProviderFailure):
            self.check(kind="clarification")
        self.assertEqual(self.check(kind="clarification", anchor_turn_id="a2", anchor_quote="can't share the volumes")["kind"],
                         "clarification")

    def test_quote_must_come_from_the_named_answer(self):
        for change in ({"anchor_quote": "can't share the volumes"}, {"anchor_turn_id": "a3"}, {"anchor_quote": "led the supplier migration"}):
            with self.assertRaises(provider.ProviderFailure):
                self.check(**change)

    def test_schema_lists_only_existing_answers(self):
        response = Mock()
        response.json.return_value = {"status": "completed", "usage": {}, "output": [{"type": "message", "content": [
            {"type": "output_text", "text": json.dumps({"question": "How did you sequence the migration?", "kind": "follow_up",
                                                        "topic": "projects", "anchor_turn_id": "a1",
                                                        "anchor_quote": "led the vendor migration"})}]}]}
        with patch.object(provider, "_post", return_value=response) as post:
            provider.next_question({"route": "cat"}, self.TURNS)
        body = post.call_args.kwargs["json"]
        self.assertEqual(body["text"]["format"]["schema"]["properties"]["anchor_turn_id"]["enum"], ["", "a1", "a2"])
        self.assertIn("clarification MUST anchor to the latest answer", body["instructions"])

    def test_returning_to_an_earlier_answer_starts_a_new_branch(self):
        turns = answered("I compared two vendors.", "We chose the cheaper one.", "It saved time.")
        turns[2].update(kind="follow_up", anchor_turn_id="a1")   # q2 follows up a1
        turns[4].update(kind="follow_up", anchor_turn_id="a2")   # q3 follows up a2: depth 2, exhausted
        self.assertTrue(next_step({"route": "cat"}, turns)["move_on"])
        turns[4].update(anchor_turn_id="a1")                     # q3 jumps back past a2: a new branch
        self.assertEqual(next_step({"route": "cat"}, turns)["branch_depth"], 1)
        self.assertFalse(next_step({"route": "cat"}, turns)["move_on"])


class ConflictTest(unittest.TestCase):
    """v8: a stated conflict forces a clarification of the latest answer; the model cannot end a session."""
    TURNS = answered("I interned at a lab for six weeks.", "I also had four interns reporting to me there.")

    def check(self, turns=None, **change):
        turns = turns or self.TURNS
        result = {"conflict": "", "question": "How did you split the work with the other interns?", "kind": "follow_up",
                  "topic": "experience", "anchor_turn_id": "a1", "anchor_quote": "interned at a lab", **change}
        return provider._check_next_question(result, {"next_step": next_step({"route": "cat"}, turns)}, turns)

    def test_conflict_requires_a_clarification_of_the_latest_answer(self):
        note = "Résumé shows a six-week internship; the answer claims four reports."
        with self.assertRaises(provider.ProviderFailure):
            self.check(conflict=note)
        with self.assertRaises(provider.ProviderFailure):  # a clarification of an older answer
            self.check(conflict=note, kind="clarification")
        ok = self.check(conflict=note, kind="clarification", anchor_turn_id="a2", anchor_quote="four interns reporting to me",
                        question="Your résumé lists an internship; could you explain the four interns reporting to you?")
        self.assertEqual(ok["kind"], "clarification")

    def test_branch_limit_allows_one_clarification_then_only_conflicts(self):
        latest = {"anchor_turn_id": "a3", "anchor_quote": "reviewed the evidence", "kind": "clarification",
                  "question": "Could you give a concrete example of that?"}
        self.assertEqual(self.check(exhausted_turns(), **latest)["kind"], "clarification")  # at the limit
        with self.assertRaises(provider.ProviderFailure):  # follow-ups stay impossible at the limit
            self.check(exhausted_turns(), **{**latest, "kind": "follow_up"})
        beyond = exhausted_turns(follow_ups=3)  # one clarification already used up
        latest.update(anchor_turn_id="a4")
        with self.assertRaises(provider.ProviderFailure):
            self.check(beyond, **latest)
        self.assertEqual(self.check(beyond, conflict="Differs from a1.", **latest)["kind"], "clarification")

    def test_model_cannot_end_the_session(self):
        body, _ = NextQuestionRequestTest.sent(self, exhausted_turns(follow_ups=1), {
            "conflict": "", "question": "What evidence did you weigh most?", "kind": "follow_up", "topic": "projects",
            "anchor_turn_id": "a2", "anchor_quote": "reviewed the evidence"})
        self.assertNotIn("end_requested", body["text"]["format"]["schema"]["properties"]["kind"]["enum"])
        self.assertNotIn("end_requested", body["instructions"])


class BeyondLimitSchemaTest(unittest.TestCase):
    def test_schema_allows_only_new_topic_once_the_extra_clarification_is_used(self):
        body, _ = NextQuestionRequestTest.sent(self, exhausted_turns(follow_ups=3), {
            "conflict": "", "question": "What do you hope to learn in the MBA?", "kind": "new_topic",
            "topic": "motivation", "anchor_turn_id": "", "anchor_quote": ""})
        properties = body["text"]["format"]["schema"]["properties"]
        self.assertEqual(properties["kind"]["enum"], ["new_topic", "off_topic"])
        self.assertEqual((properties["anchor_turn_id"]["enum"], properties["anchor_quote"]["enum"]), ([""], [""]))
        at_limit, _ = NextQuestionRequestTest.sent(self, exhausted_turns(), {
            "conflict": "", "question": "What do you hope to learn in the MBA?", "kind": "new_topic",
            "topic": "motivation", "anchor_turn_id": "", "anchor_quote": ""})
        self.assertEqual(at_limit["text"]["format"]["schema"]["properties"]["kind"]["enum"], ["new_topic", "clarification", "off_topic"])


class TopicBreadthTest(unittest.TestCase):
    """v15: a new topic must be an uncovered one, and a student is always asked about their studies."""

    def turns(self, *questions, stage="student"):
        turns = [{"role": "assistant", "id": "q1", "text": "Opening"}, {"role": "user", "id": "a1", "text": "I ran our college fest."}]
        for index, (kind, topic) in enumerate(questions, 2):
            turns += [{"role": "assistant", "id": f"q{index}", "text": f"Question {index}", "kind": kind, "topic": topic, "career_stage": stage},
                      {"role": "user", "id": f"a{index}", "text": "I ran our college fest."}]
        return turns

    def step(self, *questions, stage="student", **context):
        return next_step({"route": "auto", "question_limit": 5, **context}, self.turns(*questions, stage=stage))

    def test_student_moves_on_to_studies_even_when_follow_ups_were_labelled_education(self):
        step = self.step(("follow_up", "education"), ("follow_up", "projects"))
        self.assertEqual((step["move_on"], step["allowed_topics"]), (True, ["education"]))

    def test_the_last_question_can_only_be_the_studies_question(self):
        early = (("follow_up", "projects"), ("new_topic", "behaviour"))
        self.assertTrue(self.step(*early)["move_on"])
        step = self.step(*early, ("clarification", "behaviour"))
        self.assertEqual((step["new_topic_only"], step["allowed_topics"]), (True, ["education"]))
        properties = provider._request_schema(self.turns(*early), True, True, step["allowed_topics"])["properties"]
        self.assertEqual((properties["kind"]["enum"], properties["topic"]["enum"], properties["conflict"]["enum"]),
                         (["new_topic", "off_topic"], ["education"], [""]))

    def test_studies_are_asked_once_and_experience_is_never_assumed(self):
        step = self.step(("new_topic", "education"), ("follow_up", "education"), ("follow_up", "education"))
        self.assertFalse(step["studies_due"])
        self.assertEqual(step["allowed_topics"], ["projects", "behaviour", "motivation", "contribution"])

    def test_other_stages_and_a_chosen_focus_are_left_alone(self):
        fest = (("follow_up", "projects"), ("follow_up", "projects"))
        self.assertEqual(self.step(*fest, stage="working")["allowed_topics"],
                         ["experience", "education", "behaviour", "motivation", "contribution"])
        self.assertFalse(self.step(*fest, practice_focus="motivation")["studies_due"])

    def test_a_clarification_keeps_the_topic_it_clarifies(self):
        turns = self.turns(("follow_up", "projects"), ("follow_up", "projects"))
        result = provider._check_next_question(
            {"question": "What exactly did you run at the fest?", "kind": "clarification", "topic": "education",
             "anchor_turn_id": "a3", "anchor_quote": "ran our college fest"},
            {"next_step": next_step({"route": "auto"}, turns)}, turns)
        self.assertEqual(result["topic"], "projects")

    def test_the_fixed_fallback_asks_a_student_about_studies(self):
        from services.interviews import fallback_question
        question = fallback_question({"route": "auto"}, self.turns(("follow_up", "projects"), ("follow_up", "projects")))
        self.assertIn("from your studies", question["question"])
        self.assertEqual(question["topic"], "education")


class StayOnTopicTest(unittest.TestCase):
    """v18: the first answer on a topic is always followed up, unless the applicant cannot elaborate."""
    VAGUE = "It was a good course and I learned a lot of things from it."

    def step(self, *answers, **context):
        return next_step({"route": "auto", "question_limit": 5, **context}, answered(*answers))

    def test_first_answer_on_a_topic_cannot_be_dropped(self):
        turns = answered("I ran a warehouse.", self.VAGUE)
        output = {"conflict": "", "career_stage": "working", "kind": "clarification", "topic": "education",
                  "question": "Which one subject from that course do you use at work?",
                  "anchor_turn_id": "a2", "anchor_quote": "learned a lot of things"}
        body, (result, _) = NextQuestionRequestTest.sent(self, turns, output)
        properties = body["text"]["format"]["schema"]["properties"]
        self.assertEqual(properties["kind"]["enum"], ["follow_up", "clarification", "off_topic"])
        self.assertEqual(properties["anchor_turn_id"]["enum"], ["", "a2"])
        self.assertIn("first answer on this topic", body["instructions"])
        self.assertEqual(result["kind"], "clarification")

    def test_opening_answer_counts_as_a_first_answer(self):
        self.assertTrue(self.step(self.VAGUE)["stay_on_topic"])

    def test_someone_who_cannot_elaborate_is_moved_on(self):
        for text in ("I don't know.", "I don\u2019t remember much of it.", "I'd rather not say.", "That is confidential."):
            self.assertFalse(self.step("I ran a warehouse.", text)["stay_on_topic"], text)

    def test_later_answers_and_required_moves_are_left_alone(self):
        turns = answered("I ran a warehouse.", self.VAGUE)
        for kind in ("follow_up", "clarification", "off_topic"):
            turns[2]["kind"] = kind
            self.assertFalse(next_step({"route": "auto"}, turns)["stay_on_topic"], kind)
        turns[2].update(kind="new_topic", career_stage="student")  # studies still owed with two questions left
        step = next_step({"route": "auto", "question_limit": 4}, turns)
        self.assertEqual((step["move_on"], step["stay_on_topic"]), (True, False))


class OffTopicSchemaTest(unittest.TestCase):
    def test_no_second_consecutive_off_topic(self):
        turns = answered("Do you know about hostels?", "Still talking about hostels.")
        turns.insert(2, {"role": "assistant", "id": "q2", "text": "Please answer the question.", "kind": "off_topic"})
        turns.insert(3, {"role": "user", "id": "a2", "text": "I enjoy cooking."})
        turns[-1]["id"] = "a3"
        turns.insert(-1, {"role": "assistant", "id": "q3", "text": "Again, please answer.", "kind": "off_topic"})
        self.assertNotIn("off_topic", provider._request_schema(turns, False)["properties"]["kind"]["enum"])
        self.assertIn("off_topic", provider._request_schema(answered("Hello there friend"), False)["properties"]["kind"]["enum"])
