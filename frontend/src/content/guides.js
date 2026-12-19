// Shared by the rendered site, static HTML generation, and sitemap.
// Section fields render in this order: paragraphs, example, after, ladder, list (ordered when
// `ordered` is true), closing. All named people in examples are fictional.
const guides = [
  {
    slug: "mba-application-checklist-india",
    title: "An application checklist for Indian MBA programmes",
    description:
      "A practical system for tracking CAT-route, GMAT-route and executive MBA applications, official deadlines, documents and next actions.",
    updated: "2026-10-08",
    readingTime: "6 min",
    summary:
      "Keep one record per programme and intake. Track exam registration separately from each school’s application, and verify every deadline against the programme’s official admissions page.",
    sections: [
      {
        id: "choose-route",
        title: "Start with the programme and the route",
        paragraphs: [
          "For a two-year MBA or PGP through the CAT route, record the exam cycle, the programmes you are targeting, and the separate application or selection steps each institution asks you to complete. Do not assume one exam registration completes every school application.",
          "For a programme accepting GMAT, GRE, an executive assessment or another route, record the accepted test, score validity rules, work-experience requirements and application round from that specific programme. One-year full-time MBAs, executive formats and part-time programmes have different requirements; the label “executive MBA” is not enough to identify them.",
          "Keep two shortlists if you are exploring both routes. Compare the exact qualification, format, duration, schedule and eligibility before comparing schools. This checklist is a planning method, not a current admissions bulletin.",
        ],
      },
      {
        id: "tracker-fields",
        title: "Give every application one source of truth",
        list: [
          "School, exact programme name, intake year and application round.",
          "Admission route and the official page used to check eligibility.",
          "School application deadline, including year, closing time and timezone in your notes.",
          "Required documents and who is responsible for each one.",
          "Essay or statement prompts, word limits and the latest draft.",
          "Recommendation requests and their separate submission deadlines, if required.",
          "Interview date, format and instructions once you receive them.",
          "One next action you can finish this week.",
        ],
        paragraphs: [
          "Download the blank checklist below if you want to organise your information before creating an account. It contains no assumed school deadlines. In the workspace, start with the school, programme and official application date; add the other details as you verify them.",
        ],
      },
      {
        id: "documents",
        title: "Prepare documents without creating a second filing mess",
        paragraphs: [
          "Make a folder for each intake and a subfolder for each programme. Keep a master CV and create a school-specific copy only when required. Record a document’s readiness in the tracker while keeping the actual file in your own storage.",
          "Use clear filenames such as Programme_Intake_CV_v2. Keep an unchanged copy of anything you submit, plus the submission confirmation. Avoid replacing the submitted version with a later edit.",
          "If a recommender is involved, agree the deadline and provide relevant context early. A “requested” item is different from a “submitted” item. Check the school portal for the actual submission status.",
        ],
      },
      {
        id: "weekly-review",
        title: "Run a short weekly review",
        list: [
          "Recheck the official pages for programmes due soon and note the date you checked.",
          "Choose the next three actions across your shortlist, rather than opening every application.",
          "Review missing documents, essay drafts and recommendation requests.",
          "Check the application portal before marking a submission complete.",
          "Export your tracked deadlines to your calendar and set the reminders you need there.",
        ],
        paragraphs: [
          "The calendar export is a snapshot, not a live subscription. Export again when your plan changes and remove superseded imported events to avoid duplicates. The current tracker stores one main deadline per application; keep separate exam, scholarship and recommendation milestones in your calendar and application notes.",
        ],
      },
      {
        id: "start-small",
        title: "Your first ten minutes",
        paragraphs: [
          "Choose the programme with the nearest confirmed application deadline. Add it, paste its official source URL into your notes, and identify one missing item. Then save a rough essay paragraph or one interview example. Add the rest of your shortlist after that first useful action.",
          "MockMBA helps organise your work. It does not submit applications, verify your eligibility or guarantee an admission outcome. Always treat the institution’s current admissions instructions as authoritative.",
        ],
      },
    ],
    template: {
      href: "/templates/mba-application-checklist.csv",
      label: "Download the blank application checklist",
    },
    related: [
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      ["/mba-interview-practice", "How résumé-based interview practice works"],
      [
        "/india-mba-mock-interview",
        "IIM and ISB interview formats, by programme",
      ],
    ],
    cta: "Start your application plan",
    next: "/app/applications",
  },
  {
    slug: "mba-interview-story-bank",
    title: "Build an MBA interview story bank",
    description:
      "Prepare specific examples for MBA interviews with a reusable story bank, follow-up questions and a self-guided practice routine.",
    updated: "2026-10-08",
    readingTime: "5 min",
    summary:
      "Prepare a small set of truthful examples you can explain and question from different angles. Practise making your role, decisions and learning clear; avoid memorising a script.",
    sections: [
      {
        id: "choose-examples",
        title: "Choose examples from your actual experience",
        paragraphs: [
          "Start with five moments: a difficult decision, a disagreement, a setback, an initiative and a time you helped someone else succeed. The same example may support more than one question, but it should not be your answer to everything.",
          "For an early-career applicant, examples can come from coursework, internships, student groups, sport or volunteering. For an experienced applicant, use workplace decisions and outcomes without disclosing confidential information. The purpose is to understand your choices, not to make every story sound like a major leadership achievement.",
        ],
      },
      {
        id: "story-structure",
        title: "Use a simple story card",
        list: [
          "Context: What was happening, and why did it matter?",
          "Your responsibility: What were you personally accountable for?",
          "Decision: What options did you consider and what did you choose?",
          "Action: What did you actually do?",
          "Outcome: What changed, and what evidence supports that?",
          "Reflection: What would you repeat or change next time?",
        ],
        paragraphs: [
          "Use numbers only when you can defend them. If an outcome was shared, explain the team’s contribution and your own. An honest unresolved result can support a useful reflection.",
        ],
      },
      {
        id: "example",
        title: "Turn a vague claim into a specific explanation",
        paragraphs: [
          "Illustrative example: “I showed leadership during a group project” says little about your decision. A more specific starting point is: “Two teammates disagreed on the scope. I proposed a smaller version, wrote down the trade-offs and asked the group to choose before we divided the work.”",
          "This is a fictional illustration, not a model answer to copy. Add your real outcome and explain why your decision made sense with the information you had. If a panel asked what the other person would say about that moment, your answer should still hold together.",
        ],
      },
      {
        id: "follow-ups",
        title: "Practise the follow-ups",
        list: [
          "What was your contribution compared with the rest of the team?",
          "What alternative did you reject, and why?",
          "Who disagreed with you? What did you learn from them?",
          "How do you know your action helped?",
          "What would you do differently now?",
          "How does this experience connect to what you want to learn in an MBA?",
        ],
      },
      {
        id: "practice",
        title: "Try a short practice routine",
        paragraphs: [
          "Choose one question and answer aloud for about 90 seconds. This is a practice constraint, not a prediction of an interview’s format or time limit. Check whether a listener could identify your situation, choice and learning without extra context.",
          "Repeat once with fewer background details. Then answer two follow-ups without referring to the story card. Write one concrete improvement for the next attempt, such as explaining the alternative you considered.",
          "The Interview Studio offers saved mock sessions and a linked question bank. When AI is connected, choose typed chat or voice: hear a question, record an answer, review the transcript and send it. Without AI, a clearly labelled demo shows the flow. Voice is turn-based, and feedback does not assess accent or predict admission.",
        ],
      },
      {
        id: "programme-fit",
        title: "Prepare for the programme you actually applied to",
        paragraphs: [
          "Use the interview invitation and the programme’s official information to plan your preparation. Check any written exercise, group activity, presentation or document requirement mentioned in your instructions.",
          "For “why MBA now”, connect the experience you already have, a specific capability you want to develop, and the work you hope to do next. Research the programme before claiming it addresses that gap. Neither a practised answer nor an automated score can predict an admission result.",
        ],
      },
    ],
    template: {
      href: "/templates/interview-story-bank.txt",
      label: "Download the blank story card",
    },
    related: [
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/mba-interview-for-freshers",
        "Interview preparation for freshers",
      ],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
    ],
    cta: "Open interview practice",
    next: "/app/interviews",
  },
  {
    slug: "mba-interview-from-resume",
    title: "MBA interview questions from your résumé, with follow-ups",
    description:
      "A worked example showing how one résumé line becomes three levels of MBA interview follow-up questions, how to prepare each line and the traps to avoid.",
    updated: "2026-10-15",
    readingTime: "7 min",
    summary:
      "Treat every line on your résumé as the start of a conversation. Prepare each important line at three depths: what actually happened, why you chose that approach over others, and what you would defend or change today. If you can answer all three in your own words, you are ready for most follow-ups on that line.",
    sections: [
      {
        id: "why-one-line",
        title: "Why one line can carry a whole conversation",
        paragraphs: [
          "A résumé is a short list of claims. In an interview, a panel member may pick one claim and keep asking until they understand your part in it. The first question is usually easy. The second and third questions are where a memorised answer starts to break.",
          "That is not a trick. Follow-ups are how a stranger checks whether a short claim reflects your own thinking. You cannot predict which line will be chosen, but you can prepare every line you would be comfortable discussing for five minutes, and remove or reword any line you would not.",
        ],
      },
      {
        id: "worked-example",
        title: "Worked example: one claim, three levels",
        paragraphs: [
          "The applicant below is fictional. Riya (not a real person) has worked for three years as an operations analyst at a mid-sized lending company. One line on her résumé reads:",
        ],
        example: {
          label: "Fictional résumé line",
          lines: [
            [
              "Résumé",
              "Cut new-customer onboarding time from 9 days to 4 by redesigning the document verification step (team of 3).",
            ],
          ],
        },
        after: [
          "Here is how the questions on that one line can deepen. Each level asks for something different, so a good answer at one level does not answer the next.",
        ],
        ladder: [
          {
            level: "Level 1: What happened?",
            purpose:
              "Checks that you understand the work and can explain it simply.",
            questions: [
              "Walk me through onboarding before and after your change. Which part did you redesign?",
              "What did each of the three people in the team do?",
            ],
          },
          {
            level: "Level 2: Why this approach?",
            purpose:
              "Checks your judgement: the options you saw and the trade-off you accepted.",
            questions: [
              "Why start with document verification and not, say, the credit check?",
              "What did you have to give up or risk to make verification faster?",
            ],
          },
          {
            level: "Level 3: Would it hold up?",
            purpose:
              "Checks evidence, ownership under pressure and what you learned.",
            questions: [
              "How did you measure nine days and four days? What else changed during that period?",
              "If the compliance team had refused your change, what would you have done?",
              "Looking back, what would you do differently?",
            ],
          },
        ],
        closing: [
          "Notice that the third level is where the number gets tested. If Riya says the four-day figure came from a single good month, she should say so plainly. A careful, honest answer at level three says more about her than a perfect-sounding answer at level one.",
        ],
      },
      {
        id: "prepare-each-line",
        title: "How to prepare each résumé line",
        ordered: true,
        list: [
          "Mark the five or six lines a reader is most likely to ask about: recent roles, anything with a number, anything unusual, and your interests.",
          "For each line, write one sentence for each level: what happened, why you chose that approach, and what you would defend or change.",
          "Check every number. Know where it came from, the time period, and what else could explain it.",
          "Separate your work from the team’s work. Be ready to say “I” for your decisions and “we” for shared results.",
          "Say the answers aloud, without notes. Writing them helps you think; speaking them shows whether you can explain them.",
          "Ask a friend to read one line and ask “why?” three times. Notice where you start repeating yourself.",
        ],
        closing: [
          "If a line falls apart under this exercise, rewrite it so it is accurate. A smaller claim you can explain is better than a bigger one you cannot.",
        ],
      },
      {
        id: "common-traps",
        title: "Common traps",
        list: [
          "A number you cannot explain. If you are not sure how a figure was calculated, find out or remove it.",
          "Hiding behind “we”. Panels want to know what you decided and did, while you still give your team fair credit.",
          "Claiming the whole result. If a launch succeeded because of five teams, say which part was yours.",
          "Résumé verbs you would not say aloud, such as “spearheaded” or “synergised”. Use the plain word you would use with a colleague.",
          "Interests you cannot discuss. If you list reading, expect a question about something you read recently.",
          "Becoming defensive at level three. A question about what went wrong is a chance to show reflection, not an accusation.",
          "Sharing confidential details. Describe the situation and your reasoning without client names or private figures you are not allowed to share.",
        ],
      },
      {
        id: "practise-with-your-resume",
        title: "Practise with your own résumé",
        paragraphs: [
          "In MockMBA, you can upload or paste your résumé, edit the extracted text, and then ask for practice questions. When you ask for questions, the reviewed text is sent to our AI provider, which drafts three opening questions, each with a follow-up and a deeper follow-up. Every question shows the exact résumé excerpt it is based on, so you can see why it was asked.",
          "The questions are drafted by AI. They can misread a line or ask about something you would not emphasise. Check each premise before you practise, and use them alongside the ladder method above, not instead of it.",
        ],
      },
    ],
    related: [
      ["/mba-interview-practice", "How résumé-based interview practice works"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
    ],
    cta: "Generate questions from my résumé",
    next: "/app/interviews",
  },
  {
    slug: "mba-interview-for-freshers",
    title: "MBA interview prep for freshers with little work experience",
    description:
      "How freshers can prepare for two-year MBA interviews using coursework, clubs, internships and family responsibilities, with fictional examples.",
    updated: "2026-10-15",
    readingTime: "7 min",
    summary:
      "You do not need a job to have something worth discussing. For a two-year MBA interview, prepare to explain your academic subjects, two or three experiences from college, internships or home, and your reasons for an MBA now. Panels are looking at how you think and explain your choices, not at how impressive your titles sound.",
    sections: [
      {
        id: "what-to-expect",
        title: "What a two-year MBA interview may cover",
        paragraphs: [
          "Interviews for two-year programmes commonly draw on your academic background, your résumé, your reasons for wanting an MBA, and sometimes general awareness. Expect questions from your own degree: an engineering graduate may be asked about a core subject, and a commerce graduate about accounting or economics basics. The point is usually to see how clearly you think, not to catch you out.",
          "Some programmes also include a written exercise or a group discussion alongside the personal interview, often called WAT or GD. Formats differ between institutes and change from year to year, so treat your shortlist or interview letter as the authority. This guide focuses on the personal interview.",
        ],
      },
      {
        id: "coursework",
        title: "Use your coursework and final-year project",
        paragraphs: [
          "Your degree is the experience you have spent the most time on, so expect to be tested on it. Revise the main subjects from your final two years and be ready to explain one of them to a non-specialist in two minutes.",
          "Fictional example: Aman (not a real person) studied B.Com and did a final-year project on how small shops in his town handled GST filing. A weak answer lists the project title. A stronger answer explains what he expected to find, what surprised him (most shops relied on one local accountant), and what he would study next if he had more time.",
        ],
        list: [
          "Why did you choose this topic, and who else was involved?",
          "What did you find that you did not expect?",
          "Which subject from your degree did you find hardest, and why?",
          "How would you explain your project to someone outside your field?",
        ],
      },
      {
        id: "clubs-and-activities",
        title: "Clubs, fests and sport: talk about a decision, not a title",
        paragraphs: [
          "A title such as “sponsorship head” tells the panel very little. A specific decision tells them a lot. Pick one moment where you had to choose between options, and prepare to explain it.",
          "Fictional example: Sneha (not a real person) ran sponsorships for her college fest. Ten days before the event, the main sponsor withdrew. She had two options: cut the budget for the cultural events or approach several smaller local businesses. She chose the second, split the outreach among four volunteers, and recovered about two-thirds of the amount. She can explain what she would do differently: sign written commitments earlier.",
          "Sport, music, debating and volunteering work the same way. If you were a regular member rather than a leader, talk about something you learned from practice, a setback, or helping a teammate. You do not need to invent a leadership story.",
        ],
      },
      {
        id: "internships",
        title: "Internships, even short ones",
        paragraphs: [
          "A six-week internship is enough to discuss if you can say what the organisation needed, what you were asked to do, and what you noticed. Do not stretch it into a bigger role than it was.",
          "Fictional example: Kabir (not a real person) spent eight weeks at a small online clothing brand cleaning sales data. The work was routine, but he noticed that returns were much higher for one size range and raised it with his manager. That observation, and what happened after, makes a better answer than a list of spreadsheet tools.",
        ],
        list: [
          "What was the business trying to solve when it hired you?",
          "Which task taught you the most, and why?",
          "What did you notice that others had not, and what did you do about it?",
          "Would you work in that industry? Why or why not?",
        ],
      },
      {
        id: "family-responsibility",
        title: "Family responsibilities count too",
        paragraphs: [
          "Many applicants have carried real responsibility at home: running part of a family business, managing household finances, or caring for a relative while studying. These are valid experiences to discuss if you choose to, and they often show judgement and patience better than a college title.",
          "Fictional example: Farah (not a real person) handled the accounts of her father’s hardware shop for a year while he recovered from surgery, alongside her final-year exams. She can talk about how she learned to track credit given to regular customers, a mistake she made with one supplier payment, and how she organised her week. She does not need to share private medical details to make the point.",
          "You decide how much personal information to share. Keep the focus on what you did and learned. If a question feels too personal, it is fine to answer briefly and steer back to the experience.",
        ],
      },
      {
        id: "why-mba-now",
        title: "Why an MBA now, without work experience",
        paragraphs: [
          "Expect to be asked why you want an MBA before working. There is no single correct answer, and a borrowed one is easy to spot. Work through these questions in your own words, and be honest about what you do not yet know.",
        ],
        list: [
          "What have you seen, in study, internships or at home, that made you interested in management?",
          "What do you hope to learn in the programme that you could not easily learn in a first job?",
          "What kind of work do you want to try first after the MBA, even if you might change your mind?",
          "What would you do if you did not get an admit this year?",
        ],
      },
    ],
    related: [
      ["/mba-interview-practice", "How résumé-based interview practice works"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise a two-year MBA interview",
    next: "/app/interviews",
  },
  {
    slug: "mba-interview-work-experience",
    title: "MBA interview preparation for experienced applicants",
    description:
      "How experienced applicants can explain ownership, rejected options, outcomes and why an MBA now, with fictional examples for one-year and executive MBAs.",
    updated: "2026-10-15",
    readingTime: "7 min",
    summary:
      "With more experience, a list of responsibilities is not enough. Be ready to say what you personally owned, which alternatives you considered and rejected, what actually changed because of your work, and why a one-year or executive programme makes sense at this point in your career.",
    sections: [
      {
        id: "ownership",
        title: "Ownership: separate your decisions from your team’s work",
        paragraphs: [
          "After several years at work, most of your achievements involve other people. That is normal. The question a panel is trying to answer is which decisions were yours. Before the interview, go through each role and write down the two or three decisions you made, not the projects you were part of.",
          "Fictional example: Vikram (not a real person) is an engineering manager at a payments company. “We migrated our payment system to a new provider” describes a project. “I decided to move low-value transactions first, so that any failure would affect the fewest customers, and I agreed the rollback rule with the operations head” describes his ownership.",
        ],
        list: [
          "Which decision in this project would not have happened without you?",
          "Who disagreed with you, and how did you handle it?",
          "What did you delegate, and what did you keep?",
        ],
      },
      {
        id: "alternatives",
        title: "Alternatives: show the options you rejected",
        paragraphs: [
          "Experienced applicants are often asked to defend a decision. The strongest answers show that you saw more than one option and chose with a reason, accepting a cost.",
          "Fictional example: Meera (not a real person) is a regional sales manager for a consumer goods company. When sales in two districts fell, her team proposed a deeper discount. She considered it, along with changing distributors and retraining the existing ones. She chose retraining for one quarter because a discount would be hard to withdraw and a distributor change would disrupt retailers. She can also say what she would have done if the numbers had not improved by the end of that quarter.",
        ],
        list: [
          "What were the realistic options at the time?",
          "What did your choice cost, in money, time or relationships?",
          "What would have made you change course?",
        ],
      },
      {
        id: "outcomes",
        title:
          "Outcomes: numbers you can defend, and results that did not work",
        paragraphs: [
          "Use numbers when you know how they were measured and over what period. If you cannot share exact figures because of confidentiality, describe the direction and scale honestly: “reduced failed transactions by roughly a third over two quarters” is fine if it is true.",
          "Prepare at least one example that did not go well. Fictional example: Arjun (not a real person) led a new pricing plan for a software product that was withdrawn after three months because existing customers found it confusing. His answer covers what he assumed, which signal he missed early, and what he now checks before any pricing change. A clear failure story is often more convincing than another success.",
        ],
      },
      {
        id: "why-now",
        title: "Why an MBA now, and why this format",
        paragraphs: [
          "For a one-year or executive programme, “why now” matters as much as “why MBA”. Your answer should connect where your career is today, a specific gap you want to close, and the work you want to do next. Programme formats differ: a one-year full-time MBA and an executive programme taken alongside work are not the same thing, so explain why the format you applied to suits you.",
          "Avoid canned answers. Work through these questions in your own words:",
        ],
        list: [
          "What has changed in your work in the last two years that makes this the right time?",
          "Which skill or perspective do you lack today, and how have you tried to build it so far?",
          "What will you contribute to classmates who have similar or more experience?",
          "Why not wait two more years, or learn this on the job?",
        ],
      },
      {
        id: "non-linear-careers",
        title: "Career breaks, switches and family business",
        paragraphs: [
          "Not every career is a straight line. If you took a break, changed fields or joined a family business, explain it briefly and factually, then move to what you did and learned. You do not owe the panel private details, and you should not apologise for a sensible choice.",
          "Fictional example: Nikhil (not a real person) left a consulting role after four years to run his family’s textile trading business for two years. He prepares to explain one decision he made there, such as moving a large customer to shorter credit terms, and why he now wants a broader management education rather than continuing as before.",
        ],
      },
    ],
    related: [
      ["/mba-interview-practice", "How résumé-based interview practice works"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise an experienced-applicant interview",
    next: "/app/interviews",
  },
  {
    slug: "isb-pgp-interview",
    title: "ISB PGP interview: what to expect and how to prepare",
    description:
      "What ISB says about the PGP interview, the tentative 2026-27 windows, and how to prepare for a résumé-based panel interview, with practice questions.",
    updated: "2026-11-22",
    readingTime: "5 min",
    summary:
      "ISB says PGP interviews last about 30 minutes, are held with a panel of faculty, alumni and senior staff, and include two on-spot essays. It does not publish questions. Prepare by knowing your own résumé well.",
    sections: [
      {
        id: "what-isb-says",
        title: "What ISB says about the PGP interview",
        paragraphs: [
          "These facts are for the one-year PGP in Management, taken from ISB’s own admissions pages (checked 22 November 2026). Other ISB programmes, such as PGP PRO and PGP YL, have their own pages and dates.",
        ],
        list: [
          "After your application is verified, you may be invited to an interview. It lasts approximately 30 minutes.",
          "A panel of ISB faculty, alumni and senior staff conducts it.",
          "You can choose a virtual interview on Zoom or an in-person one at available tier-1 city locations. The admissions team makes the final assignment, and ISB says both formats are evaluated equally.",
          "You get 3 to 7 days’ notice, and you complete two on-spot essays during the interview process.",
          "ISB’s FAQ page says there is no group discussion.",
        ],
      },
      {
        id: "dates",
        title: "Round 2 and Round 3 interview windows",
        paragraphs: [
          "ISB’s deadlines page labels all interview dates as tentative. For the PGP class of 2028, Round 2 closes on 6 December 2026, with interviews from week 4 of December 2026 to week 1 of February 2027 and decisions in mid-February 2027. Round 3 closes on 17 January 2027, with interviews from week 1 to week 4 of February 2027 and decisions in mid-March 2027. Check the official page for changes.",
        ],
      },
      {
        id: "not-published",
        title: "What ISB does not publish",
        paragraphs: [
          "ISB does not publish interview questions or topics. It says every aspect of your application is considered comprehensively. It does not state the interview language, and it does not say whether the panel reads your application beforehand. Treat anything you read elsewhere about these points as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not ISB’s)",
        paragraphs: [
          "Because ISB’s interview is part of a review of your whole application, a sensible assumption is that your résumé and essays are fair material. This is our advice, not an ISB statement.",
        ],
        ordered: true,
        list: [
          "Pick the five or six résumé lines you would be happiest to discuss, and write what happened, why you chose that approach and what you would change.",
          "Check every number on your résumé, including where it came from and what else could explain it.",
          "Be ready to separate your own decisions from your team’s results.",
          "Have a plain-sentence answer for why an MBA, why now, and what you want to do afterwards.",
          "Practise writing a short, clear answer against a timer, since two on-spot essays are part of the process. ISB does not publish their length or time limit on this page.",
          "Say your answers aloud and record yourself once.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not ISB’s)",
        paragraphs: [
          "These are MockMBA practice questions for a résumé-based panel interview. They are not ISB questions, and ISB has not said it asks them.",
        ],
        list: [
          "Walk me through the project on your résumé that you are proudest of. What was your own part?",
          "What was the hardest decision you made in your last role, and what did you give up?",
          "Tell me about a time a result was worse than you expected. What did you learn?",
          "Why do you want an MBA now and not two years ago?",
          "What do you want to do after the programme, and what do you lack today?",
          "Pick one number on your résumé. How was it measured?",
          "Describe a disagreement with a senior colleague and how it ended.",
          "What would your classmates say you bring to a study group?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with ISB, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise for your ISB interview",
    next: "/app/interviews",
  },
  {
    slug: "iim-personal-interview-questions",
    title: "IIM personal interview: the kinds of questions panels ask",
    description:
      "Questions commonly asked in IIM personal interviews, grouped by background, academics, work experience, why MBA and current affairs, and how to prepare.",
    updated: "2026-12-05",
    readingTime: "7 min",
    summary:
      "IIMs do not publish interview questions. Most panels still work from the same few areas: your background, your academics, your work, your reasons for an MBA and what you know of the world. Prepare each area with specifics.",
    sections: [
      {
        id: "what-iims-publish",
        title: "What the IIMs say, and what they do not",
        paragraphs: [
          "The questions below are our grouping of commonly asked kinds of questions. They are not past questions, and no IIM has said it asks them. The schools publish how the interview is scored, not what is asked.",
        ],
        list: [
          "IIM Ahmedabad PGP: the 2027-29 policy weights the personal interview at 50% of the final composite. IIMA says panels use objective assessment criteria and candidates are allocated to panels at random. The policy does not state the interview's length or question format.",
          "IIM Bangalore PGP: the PI carries 40 of the final weights, and each panel member rates the quality of your work experience on a 5-point scale, which scales the experience score.",
          "IIM Calcutta MBA 2027-29: the PI carries 48 of 100 in the final composite. The policy page does not describe the interview format or length.",
          "IIM Kozhikode PGP 2026-28: the panel assesses academic effort and disposition, general awareness, attitude, personality, communication and quality of work experience.",
        ],
        closing: [
          "These facts are from each school's admissions policy as recorded on its MockMBA school page. Check the school's current policy before you rely on a number.",
        ],
      },
      {
        id: "background",
        title: "1. Background and personality",
        paragraphs: [
          "Expect to be asked about your hometown, family, school years, hobbies and what shaped you. The panel is checking that you are specific and honest, and it is finding things to ask next.",
          "Prepare: for each hobby or interest you list on the form, be able to say one concrete thing about it (a recent match, the last book, a technique). A hobby you cannot talk about for two minutes should come off the form.",
        ],
      },
      {
        id: "academics",
        title: "2. Academics",
        paragraphs: [
          "Panels often ask about your bachelor's subject, a subject you liked and one you did poorly in. Engineers may get asked fundamentals; commerce graduates basic accounting and economics; arts graduates why they chose the subject and what they would argue in it.",
          "Prepare: reread your final-year notes for two or three core subjects. Pick a favourite topic and explain it to a friend in plain words without jargon. If a mark dipped in a semester, have a short, true reason ready.",
        ],
      },
      {
        id: "work-experience",
        title: "3. Work experience",
        paragraphs: [
          "If you have worked, this is usually the longest part. Panels ask what you did day to day, what you decided yourself, what went wrong, and how a number on your résumé was measured. Freshers get asked the same questions about internships, projects and student roles.",
          "Prepare: for five or six résumé lines, write what happened, why you chose that approach and what you would change. Know the source of every number. Our guides on the story bank and on questions from your résumé go further.",
        ],
      },
      {
        id: "why-mba",
        title: "4. Why an MBA, why now, why this IIM",
        paragraphs: [
          "Expect: why do you want an MBA, why now, what do you want to do afterwards, and why this institute. Vague answers about leadership and learning get follow-ups that expose them.",
          "Prepare: a plain-sentence answer for each of the four. Name a skill you lack, a role you want and one real feature of the programme, taken from its official page. Be ready for what you would do if you did not get in.",
        ],
      },
      {
        id: "current-affairs",
        title: "5. Current affairs and opinion",
        paragraphs: [
          "Panels may ask about a recent economic, business or policy development, or ask your view on something. They are looking for a clear position, a reason and the ability to hear a counter-argument without getting defensive.",
          "Prepare: pick four or five live topics from the last six months, such as a Union Budget measure, an RBI decision, a major company event or a sector you work in. For each, write the facts in two lines, your view in one line and the strongest objection in one line. Read from a mix of newspapers.",
        ],
      },
      {
        id: "practise-routine",
        title: "A practice routine",
        ordered: true,
        list: [
          "Write one line of answer for each of the five areas above.",
          "Say each answer aloud against a two-minute timer.",
          "Ask a friend to interrupt with 'why?' twice per answer.",
          "Record one full mock and listen for filler, long openings and unsupported claims.",
          "Repeat on MockMBA, where follow-up questions come from your own answers.",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It is independent and not affiliated with any IIM, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/iima", "IIM Ahmedabad interview process"],
      ["/schools/iimb", "IIM Bangalore interview process"],
      ["/schools/iimc", "IIM Calcutta interview process"],
      ["/schools/iimk", "IIM Kozhikode interview process"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise an IIM-style interview",
    next: "/app/interviews",
  },
  {
    slug: "wat-topics-2027-practice",
    title: "WAT for 2027 admissions: how it works and 40 practice topics",
    description:
      "How the written ability test is run at IIMs and other schools, a bank of 40 practice WAT topics, and a structure for a 200 to 300 word answer.",
    updated: "2026-12-05",
    readingTime: "8 min",
    summary:
      "A WAT is a short essay written on the day, usually alongside the interview. Schools publish its weight and sometimes its length, not its topics. Practise with a timer and one repeatable structure.",
    sections: [
      {
        id: "how-wat-runs",
        title: "How the WAT is run",
        paragraphs: [
          "Names vary: WAT, AWT, writing ability test, written analysis test. What the schools say, from the policies recorded on our school pages:",
        ],
        list: [
          "IIM Bangalore PGP: the PI and WAT are on the same day and place. The WAT is about 30 minutes, a written note judged on content and style, and carries 10 of the final weights.",
          "IIM Kozhikode PGP 2026-28: Stage 3 is a half-day session with a written essay on a topic announced at the venue, then the personal interview. The WAT carries 20% of the final score.",
          "IIM Ahmedabad PGP: shortlisted candidates take an analytical writing test (AWT) and a PI. The 2027-29 policy weights the AWT at 10%.",
          "IIM Calcutta MBA 2027-29: the WAT carries 8 of 100 in the final composite. The policy page does not describe its format or length.",
          "MDI Gurgaon PGDM: the Written Analysis Test carries 5% in the proposed weights for 2027-29. MDI's page does not describe its format or duration.",
        ],
        closing: [
          "Several schools do not publish the word limit or the topics. The 200 to 300 word target below is our assumption, so check your call letter for the actual instruction.",
        ],
      },
      {
        id: "structure",
        title: "A structure for 200 to 300 words",
        paragraphs: [
          "Plan for two minutes before writing: put the position and two reasons in the margin. Leave two minutes to read for errors. A clear, complete 220 words usually beats an unfinished 350.",
        ],
        ordered: true,
        list: [
          "Opening, 2 sentences, about 30 words: say what the topic is about and the position you will take. Do not restate the topic.",
          "Reason one, about 60 words: one claim and one concrete fact or example.",
          "Reason two, about 60 words: a different kind of reason (economic, social, practical).",
          "The other side, about 50 words: the best argument against your position, stated fairly.",
          "Your answer to it, about 40 words: why you still hold your position, or how you would qualify it.",
          "Close, 2 sentences, about 30 words: a decision, a condition or a next step. Do not repeat the opening.",
        ],
      },
      {
        id: "topic-bank",
        title: "Practice topics (ours, not past papers)",
        paragraphs: [
          "These are MockMBA practice topics. They are not from any school's past papers, and no school has said it uses them. Time yourself at 25 to 30 minutes for each.",
        ],
        list: [
          "Should companies in India be required to offer a four-day work week?",
          "Is a degree from a top institute still the best signal of ability?",
          "Should gig workers get the same benefits as salaried employees?",
          "Does India need more nuclear power?",
          "Are coaching centres helping or harming school education?",
          "Should UPI transactions carry a small fee?",
          "Is remote work good for early-career employees?",
          "Should there be a cap on executive pay relative to median pay?",
          "Does the startup funding slowdown help or hurt the economy?",
          "Should private companies be required to hire locally?",
          "Is a cashless economy desirable for small shopkeepers?",
          "Should social media have a minimum age of 16?",
          "Are electric vehicles the right priority for Indian cities?",
          "Should school students be taught personal finance?",
          "Is the push for AI in the workplace going too fast?",
          "Should farm loans be waived?",
          "Do mergers of public sector banks help customers?",
          "Should corporate social responsibility spending be voluntary?",
          "Is India ready for a single national election cycle?",
          "Does tourism help or harm fragile places?",
          "Should private hospitals be price-regulated?",
          "Is a startup better than a large company for a first job?",
          "Should plastic packaging be banned for food products?",
          "Should higher education be free for women?",
          "Is work-life balance a realistic goal for new managers?",
          "Should a company be allowed to track employees' devices?",
          "Does a falling rupee help exporters or hurt the country?",
          "Should metros ban private cars in the city centre?",
          "Are online degrees equal to campus degrees?",
          "Should sports stars be paid more than doctors?",
          "Is the middle class carrying too much of the tax burden?",
          "Should there be a minimum wage by city?",
          "Do entrance exams measure ability or preparation?",
          "Is it ethical for companies to use customer data for pricing?",
          "Should banks be allowed to be owned by large industrial houses?",
          "Is inflation the biggest risk to household savings today?",
          "Should one language be required across all schools?",
          "Are quick-commerce apps good for cities?",
          "Is mentoring more valuable than a high salary in a first job?",
          "Should an MBA be required to be a manager?",
        ],
      },
      {
        id: "review",
        title: "How to review your own answer",
        paragraphs: [
          "Write three full answers a week from now until your date, each against the clock. Read one aloud afterwards to hear awkward sentences. Then check:",
        ],
        list: [
          "Is your position in the first two sentences?",
          "Does each reason have a fact or example, not only a claim?",
          "Did you state the other side fairly?",
          "Can a stranger tell your view from the last sentence alone?",
          "Count the errors in spelling, tense and agreement. Fewer than three is the aim.",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Its interview practice helps you rehearse the speaking side of the same selection round. It is independent and not affiliated with any school, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/iimb", "IIM Bangalore interview process"],
      ["/schools/iimk", "IIM Kozhikode interview process"],
      ["/schools/mdi", "MDI Gurgaon interview process"],
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview: the kinds of questions panels ask",
      ],
    ],
    cta: "Practise your interview round",
    next: "/app/interviews",
  },
  {
    slug: "snap-sibm-pune-ge-piwat",
    title: "SNAP to SIBM Pune: how the GE-PIWAT works",
    description:
      "How SIBM Pune selects for its MBA after SNAP: what it says about the Group Exercise, Personal Interview and WAT, what it leaves out, and how to prepare.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "SIBM Pune requires a SNAP score, then calls shortlisted candidates to Pune for a Group Exercise, Personal Interview and Written Ability Test. SNAP 2026 results come out on 12 January 2027; SIBM has not yet published its 2027 interview dates or format.",
    sections: [
      {
        id: "what-sibm-says",
        title: "What SIBM Pune says",
        paragraphs: [
          "These facts are for the SIBM Pune two-year MBA, from SIBM's own pages (checked 22 November 2026). The dates it gives are for the 2025 intake.",
        ],
        list: [
          "Step I: SNAP is required. Appearing for SNAP does not automatically qualify an applicant for the next step.",
          "Step II: candidates shortlisted on SNAP scores are called for the Group Exercise, Personal Interview and Written Ability Test (GE-PIWAT), held in Pune only.",
          "For the 2025 intake the process ran over 10 days in two windows, 5 to 9 and 12 to 16 February 2025.",
          "The group exercise assessed teamwork, communication, consensus-building, conceptual clarity and awareness of current trends.",
          "The personal interaction was one-on-one with a panelist, focused on communication skills and cultural fit.",
          "An Immersive Assessment of emotional intelligence, personality, focus and conflict management also fed into the GE-PI rounds.",
        ],
      },
      {
        id: "dates-2027",
        title: "When are the 2027 interviews, and are they online?",
        paragraphs: [
          "SNAP 2026 runs on 13, 19 and 26 December 2026, and results are declared on 12 January 2027 (SNAP's important-dates page, checked 9 December 2026). SNAP says shortlisting for the Group Exercise and Personal Interaction (GE-PI) is on your overall SNAP percentile, done separately for each programme, and that each institute publishes its own GE-PI dates.",
          "As of 9 December 2026, SIBM Pune has not published its GE-PI dates or whether the rounds will be online or in person for the 2027 intake. For the 2025 intake they were held in Pune only, in February. Check sibm.edu after 12 January 2027.",
        ],
      },
      {
        id: "not-published",
        title: "What SIBM does not publish",
        paragraphs: [
          "SIBM's admission process page gives no weightage, round durations, interview format (online or in person), documents list or 2027 dates. It directs queries to its Aspirant Relations Team. Treat any figure you see elsewhere for these as unverified, and recheck the page when your call letter arrives.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not SIBM's)",
        ordered: true,
        list: [
          "Group exercise: practise speaking up early with a point that moves the group forward, and summarising where the group agrees. SIBM names consensus-building and awareness of current trends, so keep a short list of topics you can speak on.",
          "Personal interaction: SIBM says it focuses on communication and cultural fit. Prepare a clear two-minute introduction, your reasons for choosing SIBM from its programme page, and a story about working with others.",
          "Written ability test: practise 200 to 300 word answers against a timer. Our WAT guide has a structure and a topic bank.",
          "Know your own form. Every line on your application is fair material.",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises the personal interview side by voice or text. It is independent and not affiliated with SIBM or Symbiosis, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/sibm-pune", "SIBM Pune: programme and interview facts"],
      [
        "/guides/wat-topics-2027-practice",
        "WAT for 2027 admissions: how it works and 40 practice topics",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise a personal interview",
    next: "/app/interviews",
  },
  {
    slug: "xat-xlri-interview",
    title: "XAT to XLRI: interviews for PGDM (BM) and PGDM (HRM)",
    description:
      "What XLRI Jamshedpur publishes about shortlisting and interviews for XAT 2027 candidates, what it leaves out, and how to prepare for the interview.",
    updated: "2026-12-05",
    readingTime: "5 min",
    summary:
      "XLRI shortlists XAT candidates by the third week of January 2027 and interviews for PGDM (BM) and (HRM) run from mid-February to March 2027. Its XAT page names an interview but gives no format, weights or question list.",
    sections: [
      {
        id: "what-xlri-says",
        title: "What XLRI says",
        paragraphs: [
          "These facts are from XLRI's XAT admission page (checked 22 November 2026), for PGDM (BM) and PGDM (HRM). XLRI says all dates may change.",
        ],
        list: [
          "XAT 2027 candidates (and GMAT candidates for some routes) are shortlisted by the third week of January 2027, then called for interviews.",
          "PGDM (BM) and PGDM (HRM) interviews run from mid-February to March 2027.",
          "Applicants to more than one programme may be called for multiple interviews and group discussions.",
          "XLRI says selection criteria may differ by programme.",
        ],
      },
      {
        id: "not-published",
        title: "What XLRI does not publish on that page",
        paragraphs: [
          "For PGDM (BM) and (HRM), the XAT page names an interview but does not describe a group discussion stage, the interview format, language, centres, weights or documents. Read your call letter and XLRI's current pages for these, and be careful with figures quoted elsewhere.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not XLRI's)",
        paragraphs: [
          "If you applied to several programmes, you may be interviewed more than once, so prepare each programme's reasons separately.",
        ],
        ordered: true,
        list: [
          "Write a separate 'why this programme' answer for BM and for HRM, using the programme's official page, if you applied to both.",
          "Prepare your résumé or form lines as in our guide: what you did, why, what you would change.",
          "Prepare for questions on the people side of work: a conflict, a team you led or joined, and a time you gave feedback.",
          "Keep five current topics ready, with a view and the strongest objection to it.",
          "Practise a group discussion with friends in case your call letter includes one.",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It is independent and not affiliated with XLRI, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/xlri", "XLRI: programmes and interview facts"],
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview: the kinds of questions panels ask",
      ],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise a personal interview",
    next: "/app/interviews",
  },
  {
    slug: "fms-delhi-mdi-gurgaon-selection",
    title: "FMS Delhi and MDI Gurgaon: how selection works after CAT",
    description:
      "What FMS Delhi (MBA) and MDI Gurgaon (PGDM) say about post-CAT selection for 2027-29: weightages, interview components, centres and what is unpublished.",
    updated: "2026-12-09",
    readingTime: "6 min",
    summary:
      "FMS Delhi’s MBA 2027-29 uses a statement-of-purpose discussion, an extempore and a personal interview. MDI’s PGDM 2027-29 uses a group discussion, a written analysis test and a PI. Both publish weights; neither publishes questions.",
    sections: [
      {
        id: "fms",
        title: "FMS Delhi MBA (2027-29)",
        paragraphs: [
          "From FMS’s information bulletin for the MBA Full Time programme 2027-2029, which FMS links from its MBA Full Time page (checked 9 December 2026). The weights below are the same as in the 2026-28 bulletin, now tied to CAT 2026.",
        ],
        list: [
          "CAT 2026 is required; applicants who have not taken it are not considered. Shortlisting for the interview process weights CAT sections VARC 40%, DILR 30%, QA 30%, and women get 5 extra marks for shortlisting.",
          "Final selection weights: weighted CAT 2026 score 50%, Class X 10%, Class XII 10%, discussion on statement of purpose 10%, extempore 5%, personal interview 15%. For Class X and XII, 60% and above but under 75% earns half the weight (5%), and 75% and above earns the full 10%.",
          "The statement-of-purpose discussion, extempore and personal interview are each conducted individually for every candidate.",
          "Women who appear for the interview get 5 additional marks. Originals of certificates and mark sheets are checked at the interview.",
          "The bulletin lists 251 sanctioned seats for the MBA 2027-2029 programme, plus supernumerary seats. The application fee is Rs. 1,000 (Rs. 350 for SC, ST and PWD applicants).",
          "The bulletin does not give registration or interview dates, and does not state the length, format or language of the three spoken components. FMS says to check www.fms.edu for notifications, and we found no 2027-29 interview dates published yet.",
        ],
      },
      {
        id: "mdi",
        title: "MDI Gurgaon PGDM (2027-29)",
        paragraphs: [
          "From MDI’s PGDM admissions page for the PGP 2027-29 batch (checked 9 December 2026). MDI labels the weightages proposed. The page covers PGDM and some other MDI Gurgaon PGDM programmes, and uses one set of tables for all of them.",
        ],
        list: [
          "A CAT 2026 score is required for Indian applicants. The online application ran from 24 September 2026 to 28 November 2026 (5:00 PM IST) and the page now shows applications as closed. GMAT is accepted only for the PGDM-IB programme.",
          "Stage I shortlists for GD, WAT and PI: CAT 65%, Class X 5%, Class XII 5%, graduation 5%, academic diversity 5%, gender diversity 5%, work experience 10%.",
          "Shortlisted candidates attend the Group Discussion, Written Analysis Test and Personal Interview between February and April 2027 at a centre in Bengaluru, Gurugram, Kolkata, Hyderabad, Ahmedabad or Mumbai. MDI marks centres other than Gurugram as tentative.",
          "Stage II final selection: CAT 35%, GD 10%, Written Analysis Test 5%, Behavioural Assessment Test 5%, PI 20%, graduation 5%, academic diversity 2.5%, gender diversity 2.5%, regional diversity 2.5%, sports 2.5% (national and international competitions only), work experience 10%.",
          "MDI says successful candidates will be intimated of final selection in April 2027. NRI and international applicants apply on a GMAT score and are invited for personal interviews in April 2027.",
          "The page does not describe the format or duration of the GD, WAT, Behavioural Assessment Test or PI, their language, or documents to bring.",
        ],
      },
      {
        id: "changes",
        title: "Compared with the 2026-28 intake",
        paragraphs: [
          "FMS: the selection weights and Class X and XII bands are unchanged from the 2026-28 bulletin; the exam year moves from CAT 2025 to CAT 2026. MDI: the page already described the 2027-29 batch, and we found the same stage weights as before. Both schools’ documents can change, so check them again before you apply.",
        ],
      },
      {
        id: "prepare",
        title: "What to prepare (our advice, not FMS’s or MDI’s)",
        ordered: true,
        list: [
          "FMS: your statement of purpose is the subject of a discussion carrying 10%. Reread it, and be ready to defend every claim and goal in it.",
          "FMS: an extempore means speaking on a subject with little notice. Practise a one-minute answer on random topics with a structure of point, reason, example.",
          "MDI: the PI carries 20% and the GD 10% of the proposed final weights. Practise both, and write a few WAT answers using our WAT guide.",
          "Both: keep a list of five current topics with a view, a fact and an objection.",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It is independent and not affiliated with FMS or MDI, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/fms-delhi", "FMS Delhi: programme and interview facts"],
      ["/schools/mdi", "MDI Gurgaon: programme and interview facts"],
      [
        "/guides/wat-topics-2027-practice",
        "WAT for 2027 admissions: how it works and 40 practice topics",
      ],
    ],
    cta: "Practise a personal interview",
    next: "/app/interviews",
  },
  {
    slug: "iim-interview-call-7-day-plan",
    title: "Your IIM interview call has arrived: a 7-day plan",
    description:
      "A day-by-day plan for the week after your IIM or B-school interview call: read the letter, fix your story, practise the PI and WAT, sort logistics.",
    updated: "2026-12-05",
    readingTime: "5 min",
    summary:
      "You may have days, not weeks. Spend day 1 on logistics and your form, days 2 to 5 on stories, why-MBA, current affairs and the WAT, and days 6 and 7 on a full mock and rest.",
    sections: [
      {
        id: "before-you-start",
        title: "Before day 1",
        paragraphs: [
          "Read the call letter twice. Note the date, centre, documents to carry, reporting time and whether a WAT or group round is mentioned. Calls from different schools may fall close together, so put each date in your calendar. Interview formats vary by school and batch, so check what your own school says on its MockMBA school page or its official site.",
          "This plan assumes about a week. If you have more time, repeat days 2 to 5 before the mock.",
        ],
      },
      {
        id: "plan",
        title: "The plan",
        ordered: true,
        list: [
          "Day 1, logistics and form: confirm travel and stay, and gather the documents the letter names, originals and copies. Save a copy of your application form, because the panel may ask about anything on it. Mark every line you cannot explain.",
          "Day 2, résumé and academics: pick five or six résumé lines and write what happened, why, and what you would change. Check every number. Reread the core notes of two subjects from your degree.",
          "Day 3, why MBA, why now, why this school: write a plain answer for each, using the school's official programme page. Do a recorded run-through and cut anything vague.",
          "Day 4, current affairs: choose five live topics. For each write two lines of fact, one line of view, one line of the strongest objection.",
          "Day 5, WAT: write two answers of 200 to 300 words, each in 25 to 30 minutes, with the structure in our WAT guide. Read them aloud and fix the clumsy lines.",
          "Day 6, full mock: do one complete practice interview of 20 to 30 minutes, then review the transcript or recording for filler, long openings and claims you cannot support. Fix the two weakest answers.",
          "Day 7, light day: a short run through your introduction and why-MBA answer, then pack, sleep early and leave extra travel time. Do not learn new topics today.",
        ],
      },
      {
        id: "practise",
        title: "Where MockMBA fits",
        paragraphs: [
          "MockMBA is free to use right now. Use it for the full mock on day 6 and for extra rounds on days 2 to 4. It is independent and not affiliated with any school, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview: the kinds of questions panels ask",
      ],
      [
        "/guides/wat-topics-2027-practice",
        "WAT for 2027 admissions: how it works and 40 practice topics",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Start a mock interview",
    next: "/app/interviews",
  },
  {
    slug: "iim-indore-pgp-interview",
    title: "IIM Indore PGP interview: what to expect and how to prepare",
    description:
      "What IIM Indore says about the PGP personal interview for the 2027-29 batch, how the final score is weighted, and how to prepare, with practice questions.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "IIM Indore’s PGP 2027-29 procedure has three stages: CAT eligibility, a shortlist for the Personal Interview (PI), and final selection. The PI carries 45 of 100 marks in the final score. The procedure lists no written test or group discussion and does not publish interview questions.",
    sections: [
      {
        id: "what-iim-indore-says",
        title: "What IIM Indore says about the PGP selection",
        paragraphs: [
          "These facts are for the two-year PGP at IIM Indore, from its 2027-29 batch admission procedure for CAT 2026 applicants (checked 9 December 2026). Other IIM Indore programmes have their own procedures. For the school’s full profile, see the IIM Indore page.",
        ],
        list: [
          "Selection has three stages: eligibility on CAT 2026 sectional and overall percentiles, a shortlist for the Personal Interview (PI), and final selection.",
          "The PI shortlist uses a composite score: Class X 10, Class XII 25, CAT 2026 sections 55 (VARC 16, DILR 16, QA 23), diversity factor 7, and work experience 0 to 3.",
          "Shortlisted candidates are informed in January 2027. IIM Indore does not send regret letters to those not shortlisted.",
          "PIs are held offline in Bangalore, Chennai, Delhi, Hyderabad, Indore, Kolkata and Mumbai, or online, depending on the situation. IIM Indore may change the centres.",
          "If you are shortlisted and do not attend the PI, you are not considered for final selection. IIM Indore also expects minimum performance in every PI parameter, and candidates below it in any parameter are not considered further.",
          "The final composite score is out of 100: PI 45, CAT 2026 sections 40 (VARC 20, DILR 10, QA 10), Class X 5, Class XII 5 and diversity factor 5.",
        ],
      },
      {
        id: "dates",
        title: "Dates",
        paragraphs: [
          "The procedure says CAT 2026 is on 29 November 2026 and that PI-shortlisted candidates will be informed in January 2027. It gives no PI dates and no date for final offers. Watch your email and the IIM Indore website, as the procedure itself advises.",
        ],
      },
      {
        id: "not-published",
        title: "What IIM Indore does not publish",
        paragraphs: [
          "The 2027-29 PGP procedure does not give the PI’s length, the size or make-up of the panel, the language, the names of the PI parameters, the minimum marks, or any questions or topics. It lists no written test or group discussion for the PGP, though one general note in the document refers to GD/WAT shortlists across IIMs. Treat anything you read elsewhere on these points as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not IIM Indore’s)",
        paragraphs: [
          "Since the PI is 45 of the 100 final marks and IIM Indore does not say what it asks, the safest plan is to be able to talk clearly about yourself. This is our advice, not an IIM Indore statement.",
        ],
        ordered: true,
        list: [
          "Write a two-minute introduction that covers your education, one or two things you have done, and why management.",
          "Be ready to discuss every subject and project on your résumé or application, including the ones you scored badly in.",
          "Prepare a plain answer for why an MBA, why IIM Indore and what you want to do after.",
          "Read up on two or three current business or economic topics you actually follow, and form a view you can defend.",
          "If you have work experience, be able to explain what you personally decided and what you would do differently.",
          "Practise aloud with a timer and record yourself once. Check that you answer the question that was asked.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not IIM Indore’s)",
        paragraphs: [
          "These are MockMBA practice questions for a personal interview. They are not IIM Indore questions, and IIM Indore has not said it asks them.",
        ],
        list: [
          "Tell me about yourself in two minutes.",
          "Why do you want an MBA, and why now?",
          "Why IIM Indore and why the two-year PGP?",
          "Which subject in your graduation did you enjoy most, and why?",
          "Tell me about a time you led others, even in a small way.",
          "What is one business news story you followed this month, and what do you think of it?",
          "Where do you see yourself five years after the programme?",
          "What is a weakness you are working on, and what have you done about it?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with IIM Indore, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/iim-indore", "IIM Indore: programmes, selection and sources"],
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview questions to practise",
      ],
      [
        "/guides/iim-interview-call-7-day-plan",
        "A 7-day plan after your IIM interview call",
      ],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your IIM Indore interview",
    next: "/app/interviews",
  },
  {
    slug: "iim-lucknow-pgp-interview",
    title: "IIM Lucknow PGP interview: what to expect and how to prepare",
    description:
      "What IIM Lucknow says about the WAT-PI for the 2027-29 batch, how the final score is weighted, and how to prepare, with practice questions.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "IIM Lucknow’s admission policy for the 2027-29 batch (the two-year MBA, which IIM Lucknow also calls the PGP) shortlists candidates for a Writing Ability Test and Personal Interview (WAT-PI). In the final score the PI carries 40 of 100 marks and the WAT 10. A PI score below 12 out of 40 means you are left off the merit list.",
    sections: [
      {
        id: "what-iim-lucknow-says",
        title: "What IIM Lucknow says about the WAT-PI",
        paragraphs: [
          "These facts are for the two-year MBA (PGP) at IIM Lucknow, from its admission policy for the 2027-29 batch and its programme page (checked 9 December 2026). The policy also covers MBA-ABM and MBA-SM, which have different weights. For the school’s full profile, see the IIM Lucknow page.",
        ],
        list: [
          "Stage 1 shortlists candidates for the WAT-PI. For the MBA, General category candidates need at least the 85th percentile in each CAT 2026 section and the 90th overall. Other categories have lower cut-offs in the policy.",
          "The shortlist composite is out of 100: scaled CAT score 60, Class XII marks 10, graduation marks 10, work experience up to 10, and diversity 5 for non-engineering degrees plus 5 for female candidates.",
          "The shortlist is published on www.iiml.ac.in. Shortlisted candidates must submit the WAT-PI form online by the deadline, or they are not allowed into the process.",
          "The programme page says the WAT and PI are held at Bangalore, Kolkata, Lucknow, Mumbai, Pune, New Delhi and Hyderabad from the end of February onward.",
          "The final score for the MBA is out of 100: CAT 30, academics 5 + 5 (Class XII and graduation), diversity 5, work experience 5, WAT 10 and PI 40.",
          "A pass in the PI needs at least 12 out of 40 marks. Candidates who do not pass are not on the final merit list.",
          "Work experience is verified with documents at the WAT-PI and later stages, such as an experience certificate, appointment or relieving letter, and pay slips.",
        ],
      },
      {
        id: "dates",
        title: "Dates",
        paragraphs: [
          "IIM Lucknow’s programme page lists the CAT 2026 result as tentatively in the first week of January 2027, and says the WAT and PI run from the end of February onward. It gives no more exact WAT-PI dates and no date for final offers. Check the official website after the CAT result.",
        ],
      },
      {
        id: "not-published",
        title: "What IIM Lucknow does not publish",
        paragraphs: [
          "The policy does not give the length of the PI, the panel’s make-up, the interview language, the WAT topic, length or time limit, or any questions. It does not say how the PI marks are split across parameters. Treat anything you read elsewhere on these points as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not IIM Lucknow’s)",
        paragraphs: [
          "The PI is the largest single component of the final score, and the WAT is a written task. This is our advice, not an IIM Lucknow statement.",
        ],
        ordered: true,
        list: [
          "Practise writing a short, structured essay on a current topic in a fixed time. Start with a clear stand, give two or three reasons, and end with a line of conclusion. See our WAT practice topics.",
          "Keep your documents ready, since work experience is verified at the WAT-PI.",
          "Prepare a plain answer for why an MBA, why IIM Lucknow, and what you want to do after.",
          "Be able to discuss your graduation subjects and any project or job on your application, in your own words.",
          "Form a view on two or three current business topics, and be ready to hear a counter-argument without getting defensive.",
          "Say your answers aloud and record yourself once, aiming for answers of about a minute each.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not IIM Lucknow’s)",
        paragraphs: [
          "These are MockMBA practice questions for a WAT-PI. They are not IIM Lucknow questions, and IIM Lucknow has not said it asks them.",
        ],
        list: [
          "Write 250 words in 20 minutes: should companies allow a four-day work week?",
          "Tell me about yourself, leaving out what is already on your résumé.",
          "Why do you want an MBA now, and what will you do if you do not get in?",
          "Why IIM Lucknow, and why the two-year programme?",
          "Describe a time you disagreed with a teammate or a senior. How did it end?",
          "If you have work experience: what did you decide yourself in your last role?",
          "Pick one subject from your graduation and explain a concept from it to a non-expert.",
          "What is one current economic or business issue you have followed, and what is your view?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with IIM Lucknow, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/iiml", "IIM Lucknow: programmes, selection and sources"],
      ["/guides/wat-topics-2027-practice", "WAT topics to practise for 2027"],
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview questions to practise",
      ],
      [
        "/guides/iim-interview-call-7-day-plan",
        "A 7-day plan after your IIM interview call",
      ],
    ],
    cta: "Practise for your IIM Lucknow interview",
    next: "/app/interviews",
  },
  {
    slug: "iim-kozhikode-pgp-interview",
    title: "IIM Kozhikode PGP interview dates 2027 and selection process",
    description:
      "IIMK says the PGP interview shortlist is due around the second week of January 2027. The half-day PI, how the score is weighted, and how to prepare.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "IIM Kozhikode’s PGP policy for 2027-29 calls shortlisted candidates to a half-day process built around a Personal Interview. The final score is CAT 43%, PI 40%, a verbal articulation score assessed by the panel 5%, and work experience 12%. The policy does not mention a Writing Ability Test, but a programme page still does.",
    sections: [
      {
        id: "what-iimk-says",
        title: "What IIM Kozhikode says about the PGP interview",
        paragraphs: [
          "These facts are for the two-year PGP at IIM Kozhikode, from its PGP Admissions Policy and Procedure for the 2027-2029 batch (checked 9 December 2026). Other IIMK programmes, such as PGP-Finance, have their own policies. For the school’s full profile, see the IIM Kozhikode page.",
        ],
        list: [
          "Selection has three stages: online registration for those who meet the minimum eligibility, a shortlist for the Personal Interview (PI) based on an Aggregate Index Score, and the PI itself.",
          "The shortlist score uses CAT 2026 50%, Class X 15%, Class XII 20%, gender or academic diversity (7% or 5%) and work experience up to 8%.",
          "The PI is held in Bengaluru, Hyderabad, Kolkata, Kozhikode, Mumbai and New Delhi. The entire process lasts half a day, morning or afternoon.",
          "The panel evaluates academic efforts and disposition, general awareness and social disposition, attitude, personality, communication, and the quality of work experience.",
          "The final score is CAT 2026 index 43%, PI 40%, a verbal articulation score 5% and work experience 12%. The policy says the verbal articulation score is assessed by the interview panel.",
          "You must bring originals of all academic, reservation, work-experience and professional certificates. The policy says a candidate who does not produce a required original is disqualified from attending the PI.",
        ],
      },
      {
        id: "dates",
        title: "Dates",
        paragraphs: [
          "The policy says the PI shortlist will be on the IIMK registration portal around the second week of January 2027, with call letters and venue details to be downloaded from the portal. Admission offers are expected around the first week of May 2027, after the PI process. A limited waiting list is kept.",
        ],
      },
      {
        id: "not-published",
        title: "What IIM Kozhikode does not publish",
        paragraphs: [
          "IIMK says it keeps interview performance details and attribute evaluations confidential, and that panels are formed and candidates assigned to them at random. The policy gives no questions, no panel size, no interview language and no minimum PI mark.",
          "One conflict is worth knowing about. The 2027-29 policy describes a half-day PI process and a verbal articulation score, and does not mention a Writing Ability Test (WAT). IIMK’s PGP selection-process page, last updated 9 December 2026, still says shortlisted candidates appear for a PI and a WAT. We could not settle this from IIMK’s own pages. Check your call letter on the registration portal to see what your session includes.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not IIM Kozhikode’s)",
        paragraphs: [
          "IIMK names the areas the panel looks at, so you can prepare for each. This is our advice, not an IIM Kozhikode statement.",
        ],
        ordered: true,
        list: [
          "Academic efforts: be ready to explain your graduation choices, your scores and what you did to improve.",
          "General awareness: follow a few current business, economic and social topics, and form a view you can state in a few sentences.",
          "Communication: practise short, clear answers, since a verbal articulation score is assessed by the panel.",
          "Work experience: if you have it, be able to say what you did, what you decided yourself and what you learned.",
          "Keep all original certificates ready and organised for the day.",
          "As a precaution, also practise a short timed written piece on a current topic, since a programme page still mentions a WAT. See our WAT practice topics.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not IIM Kozhikode’s)",
        paragraphs: [
          "These are MockMBA practice questions for a personal interview. They are not IIM Kozhikode questions, and IIM Kozhikode has not said it asks them.",
        ],
        list: [
          "Tell me about yourself in two minutes.",
          "What did you do in college beyond your coursework, and what did it teach you?",
          "Why an MBA, why IIM Kozhikode and why the PGP?",
          "Tell me about a time something went wrong at work or in a project. What did you do?",
          "What is one social or economic issue in India you care about, and why?",
          "Explain a business idea or news story you followed recently to someone outside the field.",
          "What do you bring to a class of people from very different backgrounds?",
          "Where do you want to be five years after the programme?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with IIM Kozhikode, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/iimk", "IIM Kozhikode: programmes, selection and sources"],
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview questions to practise",
      ],
      ["/guides/wat-topics-2027-practice", "WAT topics to practise for 2027"],
      [
        "/guides/iim-interview-call-7-day-plan",
        "A 7-day plan after your IIM interview call",
      ],
    ],
    cta: "Practise for your IIM Kozhikode interview",
    next: "/app/interviews",
  },
  {
    slug: "spjimr-pgdm-interview",
    title: "SPJIMR PGDM interview dates 2027 and selection criteria",
    description:
      "SPJIMR says PGDM interviews are usually in January and February, results in March. How profile shortlists and CAT or GMAT cut-offs work, and how to prepare.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "SPJIMR shortlists PGDM applicants on profile, with CAT or GMAT cut-offs, and calls them for an interview usually held in January and February. It does not publish questions, weights or the interview format.",
    sections: [
      {
        id: "what-spjimr-says",
        title: "What SPJIMR says about PGDM selection",
        paragraphs: [
          "These facts are for the two-year PGDM, batch 2027-29 (programme starts June 2027), taken from SPJIMR’s own PGDM admissions page, FAQ and eligibility document (checked 9 December 2026). SPJIMR’s PGDM (BM) and PGPM have separate processes.",
        ],
        list: [
          "Applicants are shortlisted on profile. SPJIMR lists three factors: consistency of the academic record, relevance of work experience (if any) for the specialisation chosen, and versatility and achievements.",
          "Applicants state two specialisation preferences from Finance, Information Management and Analytics, Marketing, and Operations and Supply Chain.",
          "Profiles are scored and sorted into two groups: a profile-based shortlist (Phase 1) and a profile-cum-score-based shortlist (Phase 2), which is made after entrance scores are available. A shortlisted applicant is invited to one interview.",
          "Meeting the entrance cut-off is mandatory for a profile-based shortlist too. For CAT 2026 the cut-offs are the 75th percentile in each section and the 85th percentile overall. GMAT cut-offs are the same percentiles. GMAT must be taken in person at a test centre.",
          "The selection list is based on a composite score of profile, academic record, CAT or GMAT scores, relevance of work experience and performance in what the eligibility document calls the two rounds of group interviews.",
          "Work experience is not mandatory. Graduates with no experience and those with less than five years can apply.",
        ],
      },
      {
        id: "dates",
        title: "Dates SPJIMR has published",
        paragraphs: [
          "For the 2027-29 batch, applications opened on 15 September 2026 and closed on 27 November 2026. The PGDM page now shows admissions as closed. The FAQ says interviews are usually held in January and February, and that final results are announced in March. It does not give exact interview dates or cities. International applicants are interviewed on an online platform chosen by SPJIMR.",
          "SPJIMR’s admissions page lists the next cycle (batch of 2028-2030) as opening in September 2027 and closing in November 2027.",
        ],
      },
      {
        id: "not-published",
        title: "What SPJIMR does not publish",
        paragraphs: [
          "SPJIMR says details of the interview process will be shared with shortlisted applicants after the shortlists are declared. It does not publish the weights of the composite score, the length of the interview, its language, the panel, or any questions. The FAQ says a shortlisted applicant is invited to one interview, while the eligibility document speaks of two rounds of group interviews. We cannot tell you how those fit together, so wait for your own invitation. Treat any detail you read elsewhere as unverified.",
          "Once you confirm an interview slot, SPJIMR says it cannot be changed or rescheduled. Supporting documents for academics, work experience, achievements and extra-curricular activities are verified before the interview stage.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not SPJIMR’s)",
        paragraphs: [
          "SPJIMR says it looks at profile, so a sensible assumption is that what you wrote in the application is fair material. This is our advice, not an SPJIMR statement.",
        ],
        ordered: true,
        list: [
          "Reread your application and be ready to give evidence for every achievement and extra-curricular activity in it, since SPJIMR verifies them.",
          "Write a short answer for why your first specialisation, and why your second, using one real example for each.",
          "If you have work experience, explain in plain words how it connects to the specialisation you chose.",
          "Be ready to explain any dip or gap in your academic record without excuses.",
          "Because SPJIMR mentions group interviews, practise a group discussion with friends: contribute early, listen, and build on others’ points.",
          "Say your answers aloud and record yourself once.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not SPJIMR’s)",
        paragraphs: [
          "These are MockMBA practice questions for a profile-based interview. They are not SPJIMR questions, and SPJIMR has not said it asks them.",
        ],
        list: [
          "Why did you choose this specialisation as your first preference?",
          "Walk me through one achievement on your application. What was your own part?",
          "How does your work experience connect to the area you want to study?",
          "Tell me about a time you led a group of peers. What went wrong, and what did you change?",
          "What is one subject from your degree where you did less well than you wanted, and why?",
          "Describe an extra-curricular activity you kept up for a long time. What did it teach you?",
          "Why do you want a two-year residential programme rather than a shorter one?",
          "What would you want to do in the first three years after the PGDM?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with SPJIMR, and it cannot predict an admission result. For programme facts, see our SPJIMR school page.",
        ],
      },
    ],
    related: [
      ["/schools/spjimr", "SPJIMR: programme and interview facts"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
      [
        "/guides/iim-personal-interview-questions",
        "Personal interview questions to practise",
      ],
    ],
    cta: "Practise for your SPJIMR interview",
    next: "/app/interviews",
  },
  {
    slug: "nmims-mba-interview",
    title: "NMIMS MBA selection process and interview dates, batch 2027",
    description:
      "NMIMS selects its MBA on NMAT, then an in-person interview and/or competency test. What NMIMS has published, which dates are still to come, and how to prepare.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "NMIMS selects MBA applicants through NMAT by GMAC, then a second stage in person that may include a competency test and/or a personal interview. It publishes no weights and no second-stage dates yet.",
    sections: [
      {
        id: "what-nmims-says",
        title: "What NMIMS says about MBA selection",
        paragraphs: [
          "These facts are for the full-time MBA at the School of Business Management, NMIMS Mumbai, from the NMIMS admission handout for NMAT 2026, which says it covers the batch of 2027 (checked 9 December 2026). The same handout covers other NMIMS campuses and specialised MBAs, and the Pharmaceutical Management MBA has a separate selection process.",
        ],
        list: [
          "Stage 1: an NMAT by GMAC score is mandatory. You register with GMAC first, then on the NMIMS portal with your GMAC registration number. NMIMS accepts only the score of the first NMAT attempt.",
          "You must select at least five programme preferences at registration. NMIMS says these are for information only, and final preferences are collected in Stage 2 after shortlisting.",
          "Stage 2: shortlisting uses NMAT sectional and total scores.",
          "NMIMS then runs a second stage for shortlisted candidates. It says this stage may include a Competency Test and/or a Personal Interview, that details will be informed later, and that the process is in person. Bring your NMAT scorecard.",
          "The call letter appears on your dashboard. It is not sent by email or post.",
          "The final merit list is based on the NMAT, the personal interview, the competency test, work experience and past academic performance.",
          "Work experience of more than one year is given weightage in the merit list. NMIMS counts it only if the company is listed in both the GSTIN and TAN databases, and does not count training, internships, family business, self-employment or cash-paid salary.",
        ],
      },
      {
        id: "dates",
        title: "Dates NMIMS has published",
        paragraphs: [
          "The handout shows the NMIMS application opening on 20 August 2026. The end date differs between two copies on NMIMS’s own site: the main handout says 31 October 2026, while the copy linked from the MBA programme page says 10 October 2026. Check the portal for the current date. Both copies say the dates for the second stage, the merit list and fee payment will be declared later, and we found no second-stage dates published yet.",
        ],
      },
      {
        id: "last-cycle",
        title: "What the second stage looked like last cycle (2024)",
        paragraphs: [
          "NMIMS’s 2024 notice for the MBA second stage described a day on the Mumbai campus with a computer-based Written Analytical Test, a WATSON test and a personal interview, taking 4 to 4½ hours. It asked candidates to bring a photo ID and the NMAT admit card, and, if they had work experience, Form 16, the appointment letter and the latest salary slip. This is from 2024, and NMIMS’s current handout does not repeat it. Do not assume the same format applies for the batch of 2027.",
        ],
      },
      {
        id: "not-published",
        title: "What NMIMS does not publish",
        paragraphs: [
          "NMIMS publishes no weights for the merit list, no NMAT cut-offs, and no description of the Competency Test. It does not give the interview length, language or questions. The MBA programme page also describes the entrance as a written examination, group discussion and personal interview, which does not match the handout’s wording, so rely on the handout and your call letter.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not NMIMS’s)",
        paragraphs: [
          "NMIMS says work experience and academics count, so your résumé is likely to come up. This is our advice, not an NMIMS statement.",
        ],
        ordered: true,
        list: [
          "Keep your documents ready: mark sheets for every year, and, if you have experience, Form 16, appointment letter and salary slips. NMIMS says a third party verifies work experience.",
          "Practise a short written answer to a business or current-affairs prompt against a timer, in case the second stage includes a written test. NMIMS does not confirm one for the batch of 2027.",
          "Prepare a clear answer for why an MBA, why now, and why this programme.",
          "Pick five résumé lines or academic projects you can discuss in detail, with your own part clearly separated from the team’s.",
          "Say your answers aloud and record yourself once.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not NMIMS’s)",
        paragraphs: [
          "These are MockMBA practice questions for a personal interview. They are not NMIMS questions, and NMIMS has not said it asks them.",
        ],
        list: [
          "Why do you want an MBA, and why now?",
          "Walk me through your résumé in two minutes.",
          "Tell me about a project where you disagreed with your team. How did it end?",
          "How did your NMAT preparation go, and which section was hardest for you?",
          "What did you learn from a failure in college or at work?",
          "Which business story from the past month interests you, and why?",
          "Where do you see yourself two years after the MBA?",
          "If you were offered a different campus or specialisation, how would you decide?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with NMIMS, and it cannot predict an admission result. For programme facts, see our NMIMS Mumbai school page.",
        ],
      },
    ],
    related: [
      ["/schools/nmims-mumbai", "NMIMS Mumbai: programme and interview facts"],
      [
        "/guides/wat-topics-2027-practice",
        "WAT for 2027 admissions: how it works and 40 practice topics",
      ],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/iim-personal-interview-questions",
        "Personal interview questions to practise",
      ],
    ],
    cta: "Practise for your NMIMS interview",
    next: "/app/interviews",
  },
  {
    slug: "insead-mba-interview",
    title: "INSEAD MBA interview: Kira video, alumni rounds, 2027 dates",
    description:
      "INSEAD MBA Round 3 closes 19 January 2027, with interview decisions on 19 February. What the Kira video and two alumni interviews involve, and how to prepare.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "INSEAD’s MBA has two interview steps: a Kira video and written assessment of about 15 to 20 minutes after you apply, then, if you are pre-selected, interviews with two INSEAD alumni. INSEAD does not publish the questions.",
    sections: [
      {
        id: "what-insead-says",
        title: "What INSEAD says about the MBA interview",
        paragraphs: [
          "These facts are for the one-year INSEAD MBA, taken from INSEAD’s own MBA admissions page (checked 9 December 2026). INSEAD’s other programmes have their own pages. For school-level facts, see the INSEAD page.",
        ],
        list: [
          "Video assessment: after you submit the online application, Kira Talent emails you a unique link. You must complete it within 48 hours of your application deadline.",
          "It has four video questions, each with 45 seconds to prepare and 60 seconds to respond. The final question is written, with five minutes to answer. The whole assessment takes approximately 15 to 20 minutes.",
          "Alumni interviews: if you are pre-selected, you are invited to interview with two INSEAD alumni. These interviews typically take place in your country of residence.",
          "After that, the Admissions Committee reviews your application, using the feedback from your alumni interviewers.",
          "INSEAD says the full process takes up to 10 weeks from the date of submission.",
        ],
      },
      {
        id: "dates",
        title: "August 2027 intake dates",
        paragraphs: [
          "INSEAD’s page lists an application deadline, an interview decision notification and a final decision notification for each round. For the MBA August 2027 intake: Round 3 closes on 19 January 2027, with interview decisions on 19 February 2027 and final decisions on 19 March 2027. Round 4 closes on 9 March 2027, with interview decisions on 9 April 2027 and final decisions on 7 May 2027. Rounds 1 and 2 have already closed. Dates can change, so check the official page.",
        ],
      },
      {
        id: "not-published",
        title: "What INSEAD does not publish",
        paragraphs: [
          "On the page we read, INSEAD does not publish the video or alumni interview questions, the length of the alumni interviews, or whether they are in person or online. It does not say how the video assessment is scored or how much weight each step carries. Treat anything you read elsewhere about these points as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not INSEAD’s)",
        paragraphs: [
          "INSEAD lists four admissions criteria on the same page: ability to contribute, academic capacity, international motivation and leadership potential. It is reasonable to expect your answers to touch these. This is our advice, not an INSEAD statement.",
        ],
        ordered: true,
        list: [
          "Practise answering out loud against a timer: 45 seconds to think, 60 seconds to speak. Then practise a five-minute written answer.",
          "Re-read your own application, including the job description answers and the motivation essays. Your interviewers are likely to have your story in front of them, so your answers should match it.",
          "Prepare two or three real stories you can tell in under a minute: a time you led others, a stressful situation, and a time you worked across cultures.",
          "Write a plain-sentence answer for why an MBA, why INSEAD, and what you want to do afterwards.",
          "Know your résumé numbers and which parts were your own decisions.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not INSEAD’s)",
        paragraphs: [
          "These are MockMBA practice questions. They are not INSEAD questions, and INSEAD has not said it asks them.",
        ],
        list: [
          "In one minute, tell me why you want an MBA now.",
          "Describe a time you led people who did not have to follow you.",
          "Tell me about a stressful situation at work and how you handled it.",
          "What is one weakness in how you lead, and what are you doing about it?",
          "Describe working with someone from a very different culture. What did you change?",
          "What do you want to do after the programme, and where?",
          "Walk me through a résumé line you are proud of. What was your own part?",
          "What would you bring to your classmates?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with INSEAD, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/insead", "INSEAD MBA: school facts and sources"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise for your INSEAD interview",
    next: "/app/interviews",
  },
  {
    slug: "lbs-mba-interview",
    title: "London Business School MBA interview and how to prepare",
    description:
      "What London Business School says about the MBA interview, the August 2027 round dates, and how to prepare, with practice questions.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "London Business School says selected MBA applicants are interviewed by alumni or senior admissions staff, usually in their own region. It publishes interview windows by round but not the questions or the length.",
    sections: [
      {
        id: "what-lbs-says",
        title: "What London Business School says about the MBA interview",
        paragraphs: [
          "These facts are for the London Business School MBA (August 2027 intake, MBA2029 class), taken from LBS’s own MBA how-to-apply page (checked 9 December 2026). LBS’s other programmes have their own pages. For school-level facts, see the London Business School page.",
        ],
        list: [
          "Selected applicants are invited to an interview conducted by alumni or senior admissions staff of the MBA programme, usually in the region where you are based.",
          "After you submit, your Regional Admissions Manager begins finding an interviewer for you if the Admissions Committee takes your application forward.",
          "Depending on interviewer availability, you may be asked to travel to complete your interview.",
          "Interview feedback is combined with your initial application. The Admissions Committee then decides: offer, reject or waitlist.",
          "LBS says offers are made by email, which may arrive outside working hours because of time zones.",
        ],
      },
      {
        id: "dates",
        title: "August 2027 intake rounds",
        paragraphs: [
          "LBS’s calendar gives, for each round, the application deadline, the date interview decisions are sent, an interview period and the admission decision date. Round 2: deadline 8 January 2027, interview decisions 9 February 2027, interviews early February to early March 2027, admission decision 1 April 2027. Round 3: deadline 22 March 2027, interview decisions 15 April 2027, interviews end of April to mid-May 2027, admission decision 3 June 2027. Round 1 has closed. All deadlines are 17:00 UK time. Check the official page for changes.",
        ],
      },
      {
        id: "not-published",
        title: "What LBS does not publish",
        paragraphs: [
          "On the page we read, LBS does not publish the interview questions, how long the interview lasts, or whether it is online or in person. It does not say whether the interviewer has read your application. Treat anything you read elsewhere about these points as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not LBS’s)",
        paragraphs: [
          "LBS’s essays ask about your post-MBA goals and how your experience and the LBS programme contribute to them, and what makes you unique. Your interviewer is likely to explore the same ground, so this is our advice, not an LBS statement.",
        ],
        ordered: true,
        list: [
          "Re-read your essays and CV, and be ready to say more about every line.",
          "Write a plain-sentence answer for your post-MBA goal, and why London Business School helps you reach it.",
          "Prepare answers to “what makes you unique” with one real example, not a list of adjectives.",
          "Choose three stories: one about leading, one about a setback, one about working with a team.",
          "Check every number on your CV and know how it was measured.",
          "Say your answers aloud and record yourself once.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not LBS’s)",
        paragraphs: [
          "These are MockMBA practice questions. They are not LBS questions, and LBS has not said it asks them.",
        ],
        list: [
          "What do you want to do after the MBA, and why is it the right next step?",
          "Why London Business School rather than another school?",
          "What makes you different from other applicants with your background?",
          "Tell me about a time you led a team through something difficult.",
          "Describe a decision you made with incomplete information.",
          "Walk me through one CV line. What was your own part in it?",
          "What would classmates say you contribute to a study group?",
          "What are you worried about in the application?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the kind of conversation described above. It is independent and not affiliated with London Business School, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/lbs", "London Business School MBA: school facts and sources"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise for your LBS interview",
    next: "/app/interviews",
  },
  {
    slug: "hec-paris-mba-interview",
    title: "HEC Paris MBA interview: what to expect and how to prepare",
    description:
      "What HEC Paris says about the MBA interviews, the two alumni interviews with a 10-minute presentation, the 2027 deadlines, and how to prepare.",
    updated: "2026-12-09",
    readingTime: "5 min",
    summary:
      "HEC Paris says MBA applicants who pass the Pre-Selection Jury have two separate interviews with HEC Paris MBA alumni, in English. Each has a 10-minute presentation on a topic of your choice, then a discussion of your application.",
    sections: [
      {
        id: "what-hec-says",
        title: "What HEC Paris says about the MBA interview",
        paragraphs: [
          "These facts are for the HEC Paris MBA, taken from HEC’s own MBA how-do-I-apply page (checked 9 December 2026). The Master in Management and Executive MBA have their own pages. For school-level facts, see the HEC Paris page.",
        ],
        list: [
          "The Admissions Board holds a Pre-Selection Jury. It looks at your education, professional experience, international exposure, essays and recommendation letters, and decides who is invited to interview.",
          "If you pass, you are invited to two separate interviews. The interviewers are alumni of the HEC Paris MBA.",
          "HEC says the interviews assess communication skills, leadership potential, aspirations and values.",
          "Both interviews have equal weight in the decision.",
          "Each consists of a 10-minute oral presentation on the topic of your choice, followed by an in-depth discussion concerning your application. The interviews are in English.",
          "They usually take place in the two weeks leading up to the final Admissions Jury.",
          "After the interviews, the Admissions Jury reviews your application, including your essays, recommendation letters and the interviewers’ notes.",
        ],
      },
      {
        id: "dates",
        title: "Deadlines for the September 2027 intake",
        paragraphs: [
          "HEC admits on a rolling basis and says you will know within five weeks of the deadline. Its deadlines page lists these dates for the September 2027 intake, with decision dates: 11 January 2027 (decision 19 February), 15 February (19 March), 15 March (16 April), 12 April (21 May), 17 May (18 June) and 14 June 2027 (16 July). HEC says deadlines may change. It does not publish separate interview dates on this page, only that interviews fall in the two weeks before the jury.",
        ],
      },
      {
        id: "not-published",
        title: "What HEC does not publish",
        paragraphs: [
          "On the pages we read, HEC does not publish the interview questions, the total length of each interview, or whether interviews are online or in person. It does not say what makes a presentation topic a good one. Treat anything you read elsewhere about these points as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not HEC’s)",
        paragraphs: [
          "The 10-minute presentation is the unusual part, so most of your preparation should go there. This is our advice, not an HEC statement.",
        ],
        ordered: true,
        list: [
          "Choose a topic you know well and can explain simply. HEC lets you pick, so pick one that shows how you think.",
          "Time yourself. Aim for a clear start, three main points and a short close, and be ready for questions that interrupt.",
          "Plan for two interviews. Prepare a second topic or angle in case your interviewers compare notes, and keep your core story consistent.",
          "Be ready to discuss anything in your application: essays, recommendations and résumé lines.",
          "Practise saying why an MBA, why HEC Paris, and what you want to do afterwards, in English and in plain sentences.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not HEC’s)",
        paragraphs: [
          "These are MockMBA practice questions for the discussion that follows a presentation. They are not HEC questions, and HEC has not said it asks them.",
        ],
        list: [
          "Why did you choose that topic for your presentation?",
          "What would you change about your presentation if you gave it again?",
          "Why do you want an MBA now, and why HEC Paris?",
          "Tell me about a time you led a team through a disagreement.",
          "Which part of your application are you least sure about?",
          "How have you worked with people from other countries?",
          "What do you want to do after the programme?",
          "Walk me through one résumé line. What was your own part?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, so you can rehearse the discussion part of the interview. It is independent and not affiliated with HEC Paris, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/hec-paris", "HEC Paris MBA: school facts and sources"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      [
        "/guides/mba-interview-work-experience",
        "Interview preparation for experienced applicants",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
    ],
    cta: "Practise for your HEC Paris interview",
    next: "/app/interviews",
  },
  {
    slug: "mba-mock-interview-how-to-practise",
    title: "MBA mock interview: how to practise and what to review",
    description:
      "How to run a useful MBA mock interview: set it up, time it, record it and review your answers. For CAT/PI and international applicants, with practice questions.",
    updated: "2026-12-19",
    readingTime: "5 min",
    summary:
      "A mock interview is useful only if you review it. Run it aloud with a timer, record it, and check three things afterwards: did you answer the question asked, can you back every claim, and are you too long.",
    sections: [
      {
        id: "why",
        title: "What a mock interview is for",
        paragraphs: [
          "A mock interview shows you how your answers sound out loud. Most weak answers are not wrong, they are long, vague or unsupported, and you only notice that when you hear yourself. Schools differ in format, so check what your own school says on its MockMBA school page or its official site before you decide what to practise.",
        ],
      },
      {
        id: "set-up",
        title: "How to set one up",
        ordered: true,
        list: [
          "Pick the target: one school and one programme, for example a two-year PGP or a full-time MBA. Read that school’s official interview page first.",
          "Keep your résumé or application form open beside you, because the panel may ask about any line on it.",
          "Set a timer for 20 to 30 minutes and do not pause it. Answer aloud, not in your head.",
          "Record audio or video. Do not skip this step. It is the part that makes the mock useful.",
          "Ask for follow-ups. Whoever asks the questions, a friend, a mentor or software, should push on your last answer, not move on.",
        ],
      },
      {
        id: "review",
        title: "What to check afterwards",
        paragraphs: [
          "Play the recording back once and mark each answer against these checks. This is our method, not a school’s.",
        ],
        list: [
          "Did you answer the question that was asked, in the first two sentences?",
          "Is every claim backed by one concrete example, with your own role and a number you can defend?",
          "Is the answer under about two minutes, with no long warm-up?",
          "Would you be comfortable if the next question dug into it?",
          "Fix the two weakest answers, then redo only those.",
        ],
      },
      {
        id: "questions",
        title: "Practice questions (ours, not any school’s)",
        paragraphs: [
          "These are MockMBA practice questions. No school has said it asks them.",
        ],
        list: [
          "Tell me about yourself in two minutes.",
          "Why an MBA, and why now?",
          "Why this school and this programme?",
          "Walk me through one line on your résumé and what you personally did.",
          "Tell me about a time something went wrong and what you did.",
          "What is one current business topic you follow, and what is your view?",
          "What do you want to do after the programme, and why that?",
          "What would you like to ask me?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts questions from it and follows up on your answers, by typed chat or turn-based voice, with a saved transcript to review. It is independent and not affiliated with any school, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/iim-interview-call-7-day-plan",
        "A 7-day plan after your IIM interview call",
      ],
    ],
    cta: "Start a mock interview",
    next: "/app/interviews",
  },
  {
    slug: "what-is-wat-gd-pi-mba-admissions",
    title: "What is WAT, GD and PI in MBA admissions? How to prepare",
    description:
      "What WAT, GD and PI mean in Indian MBA admissions, how schools weigh them (MDI as an example), and a plain way to prepare for each round, with practice prompts.",
    updated: "2026-12-19",
    readingTime: "5 min",
    summary:
      "WAT is a timed written essay, GD is a group discussion (some schools call it a group exercise) and PI is a one-on-one personal interview. Schools run them after CAT and weigh them differently, so read your own school’s page.",
    sections: [
      {
        id: "meanings",
        title: "What the three rounds are",
        list: [
          "WAT, Written Ability or Written Analysis Test: a short essay on a topic, written against a clock. Schools use different names for it.",
          "GD, Group Discussion: a small group is given a topic and discusses it while assessors watch. Some schools call this a Group Exercise.",
          "PI, Personal Interview: a one-on-one or panel conversation about you, your résumé, your reasons for an MBA and sometimes current affairs.",
        ],
        paragraphs: [
          "These are common labels, not one national format. Each school sets its own rounds, order, length and weights.",
        ],
      },
      {
        id: "example",
        title: "One example: MDI Gurgaon’s PGDM",
        paragraphs: [
          "MDI Gurgaon’s PGDM page for the 2027-29 batch (checked 19 December 2026) says shortlisted candidates are called for a Group Discussion, Written Analysis Test and Personal Interview between February and April 2027. Its proposed final weightage includes GD 10%, Written Analysis Test 5%, Behavioural Assessment Test 5% and PI 20%. Other schools weigh these differently, and some, such as IIM Indore for its PGP, list a personal interview without a GD. See the school pages and guides below, and the official page of the school you applied to.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not any school’s)",
        ordered: true,
        list: [
          "WAT: write two answers of 200 to 300 words in 25 to 30 minutes each. Use a simple shape: a position, two reasons with an example each, one counterpoint, a closing line. Our WAT guide has a topic bank.",
          "GD: practise entering early with a point that moves the group forward, listening for what others said, and summarising where the group agrees. Keep five or six current topics ready.",
          "PI: write a two-minute introduction, plain answers for why an MBA, why now and why this school, and a story for each major résumé line.",
          "For all three: practise aloud against a timer and review a recording.",
        ],
      },
      {
        id: "practice-prompts",
        title: "Practice prompts (ours, not any school’s)",
        paragraphs: [
          "These are MockMBA prompts. No school has said it uses them.",
        ],
        list: [
          "WAT: Should companies be allowed to track employee productivity with software? Write 250 words.",
          "GD: Is a four-day work week realistic for Indian companies?",
          "PI: Tell me about a decision you made that you would now make differently.",
          "PI: What is one economic or business story from this month, and why does it matter?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises the personal interview side, by typed chat or turn-based voice. It does not run a group discussion. It is independent and not affiliated with any school, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      [
        "/guides/wat-topics-2027-practice",
        "WAT for 2027 admissions: how it works and 40 practice topics",
      ],
      [
        "/guides/iim-personal-interview-questions",
        "IIM personal interview questions to practise",
      ],
      [
        "/guides/fms-delhi-mdi-gurgaon-selection",
        "FMS Delhi and MDI Gurgaon selection",
      ],
      ["/schools/mdi", "MDI Gurgaon: programmes, selection and sources"],
    ],
    cta: "Practise a personal interview",
    next: "/app/interviews",
  },
  {
    slug: "mdi-gurgaon-pgdm-selection-process",
    title: "MDI Gurgaon PGDM selection: GD, WAT and PI after CAT",
    description:
      "What MDI Gurgaon says about PGDM selection for the 2027-29 batch: shortlisting, GD, WAT and PI, proposed weights, centres and months. Plus how to prepare.",
    updated: "2026-12-19",
    readingTime: "5 min",
    summary:
      "MDI shortlists PGDM applicants on CAT 2026 and the application form, then calls them for a Group Discussion, Written Analysis Test and Personal Interview between February and April 2027. Its proposed weights put the PI at 20% of the final score.",
    sections: [
      {
        id: "what-mdi-says",
        title: "What MDI Gurgaon says",
        paragraphs: [
          "These facts are for the PGDM at MDI Gurgaon, from MDI’s admission page for the PGP 2027-29 batch (checked 19 December 2026). The same page also covers PGDM-HRM, PGDM-IB, PGDM-Business Analytics and PGDM-BFS. MDI labels the weights below as proposed.",
        ],
        list: [
          "A CAT 2026 score is required. The MDI application was open from 24 September to 28 November 2026 and the page now shows applications closed. CAT was on 29 November 2026.",
          "Stage I shortlists for WAT, GD and PI using CAT 65%, Class X 5%, Class XII 5%, graduation 5%, academic diversity 5%, gender diversity 5% and work experience 10%.",
          "Shortlisted candidates are called between February and April 2027 for Group Discussion, Written Analysis Test and Personal Interview in one of Bengaluru, Gurugram, Kolkata, Hyderabad, Ahmedabad or Mumbai. Centres other than Gurugram are tentative.",
          "Stage II final selection: CAT 35%, GD 10%, Written Analysis Test 5%, Behavioural Assessment Test 5%, PI 20%, graduation 5%, work experience 10%, and 2.5% each for academic diversity, gender diversity, regional diversity and sports.",
          "MDI says successful candidates will be intimated of final selection in April 2027.",
        ],
      },
      {
        id: "not-published",
        title: "What MDI does not publish",
        paragraphs: [
          "The page does not give the format, length or language of the GD, WAT or PI, the Behavioural Assessment Test format, exact dates for each centre, or any questions or topics. It does not say whether rounds are online or in person. Treat figures you see elsewhere for these as unverified, and recheck the page and your call letter.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not MDI’s)",
        ordered: true,
        list: [
          "Since the PI is 20% and the GD, WAT and Behavioural test together are 20%, prepare all four. Do not put everything into the interview.",
          "WAT: practise 200 to 300 word essays against a timer and read them back for clumsy lines.",
          "GD: keep five or six current topics ready, practise opening with a point and summarising, and listen more than you think you should.",
          "PI: write a two-minute introduction, plain answers for why an MBA, why now and why MDI from its programme page, and a story for each résumé line. Be ready on your graduation subjects.",
          "Because MDI does not give formats, practise each round in more than one style.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not MDI’s)",
        paragraphs: [
          "These are MockMBA practice questions. MDI has not said it asks them.",
        ],
        list: [
          "Tell me about yourself in two minutes.",
          "Why the PGDM at MDI Gurgaon rather than another programme?",
          "Which subject in your graduation did you like most, and why?",
          "Tell me about a time you worked in a team and disagreed.",
          "What business or economic news have you followed this month?",
          "Where do you want to be five years after the programme?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises the personal interview by typed chat or turn-based voice. It does not run a group discussion or timed essay. It is independent and not affiliated with MDI, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/mdi", "MDI Gurgaon: programmes, selection and sources"],
      [
        "/guides/fms-delhi-mdi-gurgaon-selection",
        "FMS Delhi and MDI Gurgaon selection",
      ],
      [
        "/guides/wat-topics-2027-practice",
        "WAT for 2027 admissions: how it works and 40 practice topics",
      ],
      [
        "/guides/what-is-wat-gd-pi-mba-admissions",
        "What is WAT, GD and PI in MBA admissions?",
      ],
    ],
    cta: "Practise for your MDI interview",
    next: "/app/interviews",
  },
  {
    slug: "yale-som-mba-interview",
    title: "Yale SOM MBA interview: video questions and interview",
    description:
      "What Yale SOM says about its MBA interview, video questions and Behavioral Assessment, how invitations work, and how to prepare, with practice questions.",
    updated: "2026-12-19",
    readingTime: "5 min",
    summary:
      "Yale SOM’s MBA has three parts besides the written application: a Behavioral Assessment, two 60-second video questions, and an invitation-only 30-minute blind interview. Yale does not give dates for interview invitations.",
    sections: [
      {
        id: "what-yale-says",
        title: "What Yale SOM says",
        paragraphs: [
          "These facts are for the Yale SOM MBA, from its application guide (checked 19 December 2026). The page lists three deadlines: 15 September 2026, 6 January 2027 and 7 April 2027.",
        ],
        list: [
          "The Behavioral Assessment is an online exercise that takes about 25 minutes. Yale says it is never the deciding factor and is used with the rest of your profile.",
          "The video questions come after you submit and pay the fee: two previously recorded questions from admissions team members, 60 seconds to answer each. Yale says they are not a substitute for the interview and are used with a light touch.",
          "Interviews are by invitation on a rolling basis through each round. Yale says a late invitation is not a cause for concern.",
          "An interview is 30 minutes with a current second-year student, recent alum or Admissions Committee member. It is blind: the interviewer sees only your résumé.",
          "Yale says the questions are largely behavioral, about how you handled situations, plus your MBA and post-MBA plans.",
          "Yale says you can be waitlisted without an interview, and may be invited to interview and admitted at any point in the cycle.",
        ],
      },
      {
        id: "invitation-dates",
        title: "When are Round 2 interview invitations sent?",
        paragraphs: [
          "The application guide gives the Round 2 deadline (6 January 2027) but no dates for interview invitations. Yale says it does not begin review until after each deadline. Watch your application portal and email rather than relying on dates posted by others.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not Yale’s)",
        ordered: true,
        list: [
          "Reread your résumé and application. A blind interviewer will start from the résumé, so be ready on every line.",
          "Prepare six to eight behavioral stories, each with the situation, what you did, and the result. Our story bank guide shows a structure.",
          "Write a clear answer for why an MBA, why now and why Yale SOM.",
          "For the video questions, practise 60-second answers aloud so you reach the point before the clock runs out. Do not read from a script.",
          "Practise aloud with a timer and review a recording.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not Yale’s)",
        paragraphs: [
          "These are MockMBA practice questions. Yale has not said it asks them.",
        ],
        list: [
          "Walk me through your résumé.",
          "Tell me about a time you worked with someone you disagreed with.",
          "Describe a decision you made with incomplete information.",
          "Why an MBA now, and what do you plan to do after?",
          "Why Yale SOM?",
          "Tell me about a time you led without formal authority.",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts behavioral questions from it and follows up on your answers. It is independent and not affiliated with Yale, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/yale-som", "Yale SOM: programme, interview and sources"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your Yale SOM interview",
    next: "/app/interviews",
  },
  {
    slug: "tuck-mba-interview",
    title: "Tuck MBA interview: format, timing and practice questions",
    description:
      "What Tuck says about its Full-Time MBA interview: guaranteed and invitational paths, notification timing by round, 30 to 45 minutes, resume-based.",
    updated: "2026-12-19",
    readingTime: "5 min",
    summary:
      "Every admitted Tuck applicant interviews first. The interview runs 30 to 45 minutes, is usually with a trained second-year student, and uses only your resume. Round 2 notifications run from early December 2026 to mid-March 2027.",
    sections: [
      {
        id: "what-tuck-says",
        title: "What Tuck says",
        paragraphs: [
          "These facts are for the Tuck Full-Time MBA, from Tuck’s interview page (checked 19 December 2026).",
        ],
        list: [
          "All applicants admitted to Tuck interview before an offer.",
          "Guaranteed interviews: a complete application, including test scores and Letters of Reference, by 5:00pm ET on 1 September 2026 (Round 1/Consortium 1) or 1 December 2026 (Round 2/Consortium 2). Everyone else is invited by Tuck if it helps the team assess the criteria.",
          "Tuck values all interviews equally, guaranteed or invitational, in person or virtual. For 2026-2027 it offers virtual interviews and a limited number on campus.",
          "Most interviews are with trained second-year students called Tuck Admissions Associates. They last 30 to 45 minutes.",
          "The interviewer uses only your resume and asks behavioral questions meant to draw out the Tuck criteria. You can ask questions at the end.",
        ],
      },
      {
        id: "timing",
        title: "When do interview notifications go out?",
        paragraphs: [
          "Tuck sends notifications on a rolling basis. From its page: Round 2 from early December 2026 to mid-March 2027; Round 3 from mid-March to late April 2027; Consortium 2 from early January to mid-March 2027. Tuck says most invitations go out at least one to two weeks before decisions, and that timing does not reflect interest in your application.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not Tuck’s)",
        ordered: true,
        list: [
          "Know your resume cold. The interviewer starts from it.",
          "Prepare behavioral stories for the four Tuck criteria on its criteria page: smart, accomplished, aware and encouraging.",
          "Write plain answers for why an MBA, why now and why Tuck, using Tuck’s own pages.",
          "Prepare two or three real questions for your interviewer.",
          "Practise aloud with a timer, keeping answers under about two minutes.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not Tuck’s)",
        paragraphs: [
          "These are MockMBA practice questions. Tuck has not said it asks them.",
        ],
        list: [
          "Walk me through your resume.",
          "Tell me about a time you helped a teammate succeed.",
          "Describe a time you changed your mind after new information.",
          "What is an accomplishment you are proud of, and what was your part?",
          "Why Tuck, and what would you contribute?",
          "What do you want to do after the MBA?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. Add your résumé, and it drafts behavioral questions from it and follows up on your answers. It is independent and not affiliated with Tuck or Dartmouth, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/tuck", "Tuck: programme, interview and sources"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your Tuck interview",
    next: "/app/interviews",
  },
  {
    slug: "darden-mba-interview",
    title: "Darden MBA interview: format, invitations and questions",
    description:
      "What UVA Darden says about its Full-Time MBA interview: up to 45 minutes, anonymous, interviewer has not read your file, invitation-only rounds.",
    updated: "2026-12-19",
    readingTime: "4 min",
    summary:
      "Darden interviews are required, last up to 45 minutes, and are anonymous: your interviewer has not read your application or resume. Round 1, 2 and 3 applicants are interviewed by invitation only.",
    sections: [
      {
        id: "what-darden-says",
        title: "What UVA Darden says",
        paragraphs: [
          "These facts are for the Full-Time MBA, from Darden’s interviews page (checked 19 December 2026).",
        ],
        list: [
          "Interviews are required before acceptance and are up to 45 minutes.",
          "Darden’s policy is anonymous interviews. Your interviewer will not have read or reviewed your application or resume, and you do not need to send your resume for the interview.",
          "Interviewers are Admissions Committee members or second-year students, and Darden says interviews carry equal weight for any interviewer type.",
          "Interviews may be on-Grounds, virtual via Zoom and, in some select cases, off-Grounds.",
          "Early Action applicants could interview from August through September on a first come, first served basis, not guaranteed.",
          "For Rounds 1, 2 or 3, an invitation-only interview follows review of your application. Invitations go out on a rolling basis up to and including each round’s decision release date, and Darden says an invitation is a positive indicator whenever it arrives.",
        ],
      },
      {
        id: "not-published",
        title: "What Darden does not publish on this page",
        paragraphs: [
          "The page does not list interview questions, a scoring rubric or exact invitation dates for each round. Treat question lists you see elsewhere as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not Darden’s)",
        ordered: true,
        list: [
          "Since the interviewer has not read your file, you must tell your story from scratch. Prepare a two-minute introduction that covers who you are, what you have done and where you are going.",
          "Prepare behavioral stories with the situation, your action and the result.",
          "Write plain answers for why an MBA, why now and why Darden, using Darden’s own pages.",
          "Be ready to explain your résumé lines in one or two sentences each, since you cannot assume they are known.",
          "Practise aloud with a timer and review a recording.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not Darden’s)",
        paragraphs: [
          "These are MockMBA practice questions. Darden has not said it asks them.",
        ],
        list: [
          "Tell me about yourself.",
          "Why an MBA, and why now?",
          "Why Darden?",
          "Tell me about a team you were part of and your role in it.",
          "Describe a mistake you made and what you changed afterwards.",
          "What do you want to do after the MBA?",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises interview answers by typed chat or turn-based voice, with a saved transcript. It is independent and not affiliated with UVA or Darden, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/uva-darden", "UVA Darden: programme, interview and sources"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your Darden interview",
    next: "/app/interviews",
  },
  {
    slug: "stanford-gsb-mba-interview",
    title: "Stanford GSB MBA interview: format, timing, questions",
    description:
      "What Stanford GSB says about its MBA interview: invitation only, structured and behavioral, 45 to 60 minutes, with Round 2 interviews mid-January to mid-March.",
    updated: "2026-12-20",
    readingTime: "4 min",
    summary:
      "Stanford GSB interviews by invitation only, and requires one before any offer. It is a structured behavioral interview of 45 to 60 minutes about what you have done. Round 2 interviews take place from mid-January to mid-March.",
    sections: [
      {
        id: "what-stanford-says",
        title: "What Stanford GSB says",
        paragraphs: [
          "These facts are for the Stanford MBA, from the GSB interviews page (checked 20 December 2026).",
        ],
        list: [
          "After reviewing your application, Stanford may invite you to interview. Interviews are by invitation only.",
          "All candidates must interview before receiving an offer of admission. Being invited is a positive sign but does not guarantee admission.",
          "Your interviewer is a trained member of the global MBA alumni community or a member of the admissions team.",
          "It is a structured behavioral interview focused on your past actions, not hypothetical situations. Stanford invites you to discuss meaningful professional or community experiences from the past few years.",
          "Interviews may be remote or in person. Stanford does not accept requests to interview on campus, and says the location and date will not affect your candidacy.",
          "The interview lasts 45 to 60 minutes and is conducted in English. Stanford recommends business attire.",
          "You and your interviewer schedule it together, generally within a week of the invitation. The interviewer submits a written assessment to the admissions office.",
          "Interview windows: Round 1 mid-September to mid-November, Round 2 mid-January to mid-March, Round 3 mid-April to mid-May.",
        ],
      },
      {
        id: "not-published",
        title: "What the page does not say",
        paragraphs: [
          "Stanford does not publish interview questions or a scoring rubric on that page. Treat question lists you see elsewhere as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not Stanford’s)",
        ordered: true,
        list: [
          "Pick five or six real episodes from the last few years, work or community, and write down what you did, step by step.",
          "For each, be ready to answer “what exactly did you do?” and “what would you change?”, since the format asks about how you did things.",
          "Keep answers specific and past-tense. Avoid answering with what you would do in theory.",
          "Prepare your own questions about the programme.",
          "Practise aloud with a timer and review a recording.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not Stanford’s)",
        paragraphs: [
          "These are MockMBA practice questions. Stanford has not said it asks them.",
        ],
        list: [
          "Tell me about a time you led others without formal authority.",
          "Describe a project that did not go as planned. What did you do?",
          "Tell me about something you did in your community that mattered to you.",
          "Walk me through a hard decision you made and how you made it.",
          "Tell me about feedback that changed how you work.",
        ],
      },
      {
        id: "sources",
        title: "Source",
        list: [
          "Stanford GSB, Interviews: https://www.gsb.stanford.edu/programs/mba/admission/interviews",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises interview answers by typed chat or turn-based voice, with a saved transcript. It is independent and not affiliated with Stanford, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      [
        "/schools/stanford-gsb",
        "Stanford GSB: programme, interview and sources",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your Stanford interview",
    next: "/app/interviews",
  },
  {
    slug: "chicago-booth-mba-interview",
    title: "Chicago Booth MBA interview and video simulation guide",
    description:
      "What Chicago Booth says about its Full-Time MBA interview: invitation, about 45 minutes, virtual, one interview, plus the two-question video simulation.",
    updated: "2026-12-20",
    readingTime: "4 min",
    summary:
      "Booth has one MBA interview of about 45 minutes, held virtually with a member of the Booth community. Full-Time MBA applicants also record a two-question Video Simulation, which Booth says needs no preparation.",
    sections: [
      {
        id: "what-booth-says",
        title: "What Chicago Booth says",
        paragraphs: [
          "These facts are for the Full-Time MBA, from Booth’s MBA interview advice page dated 22 October 2026 (checked 20 December 2026).",
        ],
        list: [
          "After you receive an invitation, you have roughly a few weeks to schedule and complete your virtual interview.",
          "There is only one MBA admissions interview, conducted by a member of the Booth community.",
          "It is about 45 minutes long. Booth says questions can range from your work experience and projects to how you work in teams and how your short- and long-term goals align with a Booth MBA.",
          "All interviews are conducted virtually. Booth expects business professional attire.",
          "Full-Time MBA applicants must also complete a Video Simulation: using a third-party platform, you record yourself answering two questions in real time.",
          "Booth calls the Video Simulation a separate experience from the interview and says there is nothing you need to do to prepare for it.",
        ],
      },
      {
        id: "not-published",
        title: "What the page does not say",
        paragraphs: [
          "The page gives no sample questions, no scoring rubric and no recording length for the Video Simulation.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not Booth’s)",
        ordered: true,
        list: [
          "Booth asks you to be succinct yet comprehensive. Practise answers that give full context in under two minutes.",
          "Prepare your personal story: experiences, interests and goals in one connected thread.",
          "Write plain answers for why an MBA, why now and why Booth, using Booth’s own pages.",
          "Prepare questions for your interviewer that the website does not answer.",
          "Test your camera, audio and connection in advance, and join early.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not Booth’s)",
        paragraphs: [
          "These are MockMBA practice questions. Booth has not said it asks them.",
        ],
        list: [
          "Walk me through your career so far.",
          "Tell me about a project you are proud of and your part in it.",
          "Describe how you work in a team when you disagree with someone.",
          "How do your short-term and long-term goals connect to a Booth MBA?",
          "What would you bring to the Booth community?",
        ],
      },
      {
        id: "sources",
        title: "Source",
        list: [
          "Chicago Booth, MBA interview advice: https://www.chicagobooth.edu/why-booth/stories/chicago-booth-mba-interview-advice",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises interview answers by typed chat or turn-based voice, with a saved transcript. It is independent and not affiliated with Chicago Booth, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      [
        "/schools/chicago-booth",
        "Chicago Booth: programme, interview and sources",
      ],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your Booth interview",
    next: "/app/interviews",
  },
  {
    slug: "columbia-mba-interview",
    title: "Columbia MBA interview: invitation, format, practice",
    description:
      "What Columbia says about its full-time MBA interview: invitation only, cannot be requested, virtual, run by a student, an alumnus or admissions staff.",
    updated: "2026-12-20",
    readingTime: "4 min",
    summary:
      "Columbia interviews by invitation only and you cannot request one. Interviews are virtual, run by a second-year MBA student, an alumnus or an admissions team member. The pages we read do not give a length or questions.",
    sections: [
      {
        id: "what-columbia-says",
        title: "What Columbia Business School says",
        paragraphs: [
          "These facts are for the full-time MBA, from Columbia’s MBA admissions and application requirements pages (checked 20 December 2026).",
        ],
        list: [
          "Interviews are by invitation only and cannot be requested. The Admissions Office contacts you if you are selected.",
          "Interviews are conducted virtually by a current second-year MBA student, an alumnus or an admissions team member.",
          "For January entry, Columbia says it aims to release an interview invitation or a deny decision as soon as possible and no later than each round’s deadline.",
        ],
      },
      {
        id: "not-published",
        title: "What Columbia does not publish on those pages",
        paragraphs: [
          "The pages we read do not give an interview length, sample questions or a scoring rubric. Treat question lists you see elsewhere as unverified.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not Columbia’s)",
        ordered: true,
        list: [
          "Reread your own application. Columbia’s essays ask about your three-to-five-year goals, a time you made a team more collaborative or inclusive, and how you would co-create your MBA experience, so expect your interviewer to know your story.",
          "Prepare behavioral stories with the situation, your action and the result.",
          "Write plain answers for why an MBA, why now and why Columbia, using Columbia’s own pages.",
          "Prepare two or three real questions for your interviewer.",
          "Practise aloud with a timer and test your setup before a virtual call.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not Columbia’s)",
        paragraphs: [
          "These are MockMBA practice questions. Columbia has not said it asks them.",
        ],
        list: [
          "Walk me through your resume.",
          "What are your goals for the next three to five years?",
          "Tell me about a time you helped a team work better together.",
          "How would you use your time at Columbia?",
          "Describe a time you received difficult feedback.",
        ],
      },
      {
        id: "sources",
        title: "Sources",
        list: [
          "Columbia Business School, Full-Time MBA Admissions: https://academics.business.columbia.edu/admissions/mba",
          "Columbia Business School, MBA Application Requirements: https://academics.business.columbia.edu/admissions/mba/application-requirements",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises interview answers by typed chat or turn-based voice, with a saved transcript. It is independent and not affiliated with Columbia, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/columbia", "Columbia Business School: programme and sources"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your Columbia interview",
    next: "/app/interviews",
  },
  {
    slug: "escp-mba-interview",
    title: "ESCP MBA interview: what the school says, how to prepare",
    description:
      "What ESCP says about the MBA in International Management interview: invited after review, 1 to 2 weeks after the deadline, decision within three weeks.",
    updated: "2026-12-20",
    readingTime: "4 min",
    summary:
      "ESCP invites selected MBA applicants to a personal interview, usually 1 to 2 weeks after the application deadline. It looks at your clarity, motivation and rationale for choosing the ESCP MBA, and you hear within three weeks of the session.",
    sections: [
      {
        id: "what-escp-says",
        title: "What ESCP says",
        paragraphs: [
          "These facts are for the MBA in International Management, from ESCP’s MBA programme page (checked 20 December 2026). The Master in Management has its own process.",
        ],
        list: [
          "Step 1 is an online application with the required documents. Step 2 is the personal interview.",
          "After review, selected candidates are invited for a personal interview.",
          "ESCP says your application’s clarity, motivation and rationale for choosing the ESCP MBA are crucial factors for the Admissions Team, and that its decisions are final.",
          "The interview generally takes place within 1 to 2 weeks after the application deadline.",
          "You receive your admission decision within three weeks after the session.",
          "ESCP says the personal interview is one of the factors the Admissions Committee considers when awarding grants.",
        ],
      },
      {
        id: "not-published",
        title: "What ESCP does not publish on this page",
        paragraphs: [
          "The page does not give an interview length, format details such as in-person or online for the MBA, interviewer type or sample questions.",
        ],
      },
      {
        id: "prepare",
        title: "How to prepare (our advice, not ESCP’s)",
        ordered: true,
        list: [
          "Since ESCP names clarity, motivation and rationale, write a plain one-minute answer to “why the ESCP MBA”.",
          "Use ESCP’s own pages on its multi-campus structure to say what you would use and why.",
          "Be ready to explain your career goals and how the MBA connects them to your experience.",
          "Prepare to talk through your CV in a few sentences per role.",
          "Practise aloud with a timer.",
        ],
      },
      {
        id: "practice-questions",
        title: "Practice questions (ours, not ESCP’s)",
        paragraphs: [
          "These are MockMBA practice questions. ESCP has not said it asks them.",
        ],
        list: [
          "Why do you want an MBA, and why now?",
          "Why ESCP rather than another European MBA?",
          "Which campuses would you choose, and why?",
          "What do you want to do after the MBA?",
          "Tell me about a time you worked with people from a different background.",
        ],
      },
      {
        id: "sources",
        title: "Source",
        list: [
          "ESCP, MBA in International Management: https://escp.eu/programmes/MBA-in-international-management",
        ],
      },
      {
        id: "practise",
        title: "Practise on MockMBA",
        paragraphs: [
          "MockMBA is free to use right now. It practises interview answers by typed chat or turn-based voice, with a saved transcript. It is independent and not affiliated with ESCP, and it cannot predict an admission result.",
        ],
      },
    ],
    related: [
      ["/schools/escp", "ESCP: programmes, interview and sources"],
      ["/guides/mba-interview-story-bank", "Build an MBA interview story bank"],
      [
        "/guides/mba-interview-from-resume",
        "One résumé line, three levels of follow-up",
      ],
    ],
    cta: "Practise for your ESCP interview",
    next: "/app/interviews",
  },
];

const faqs = [
  [
    "Who is this for?",
    "Applicants preparing for MBA, executive MBA and Master in Management interviews anywhere, including Indian CAT-route and GMAT-route programmes. Requirements vary by programme; check official admissions instructions.",
  ],
  [
    "Is it free?",
    "The current pilot is free. Paid features and future prices have not been finalised.",
  ],
  [
    "Can it take a live AI interview?",
    "When AI is connected, the Interview Studio conducts mock interviews by typed chat or turn-based voice, with saved transcripts and an answer-based debrief. Without that connection, you can explore the question bank and a clearly labelled demo. This is independent practice, not an actual admissions interview.",
  ],
  [
    "Where is my work saved?",
    "Saved applications, essays and Interview Studio transcripts and debriefs are stored with your account. Studio sessions can be exported or deleted. Separate preparation notes, research notes, document checklists and unfinished drafts stay in this browser, separated by account. Those local items do not sync to another device and can be lost if browser data is cleared.",
  ],
  [
    "Does it submit applications or store my documents?",
    "No. Submit through the official school portal. The Documents area is a readiness checklist; it does not upload or store your document files.",
  ],
  [
    "Are the deadlines and reviews authoritative?",
    "Verify dates and requirements on the school’s official page. Automated essay feedback is guidance, not an admissions decision or probability. A demo or mock review is not an expert assessment.",
  ],
];
export { guides, faqs };
