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
    title:
      "MBA interview questions from your résumé: one line, three follow-ups",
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
    title: "MBA interview preparation for freshers and early-career applicants",
    description:
      "How freshers and applicants with little work experience can prepare for two-year MBA interviews using coursework, clubs, internships and family responsibilities, with fictional examples.",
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
      "How applicants with several years of work experience can explain ownership, rejected alternatives, outcomes and why an MBA now, with fictional examples for one-year and executive MBA interviews.",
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
      "The kinds of questions commonly asked in IIM personal interviews, grouped by background, academics, work experience, why MBA and current affairs, with how to prepare each.",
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
      "How SIBM Pune selects for its MBA after SNAP: what SIBM says about the Group Exercise, Personal Interview and Written Ability Test, what it does not publish, and how to prepare.",
    updated: "2026-12-05",
    readingTime: "5 min",
    summary:
      "SIBM Pune requires a SNAP score, then calls shortlisted candidates to Pune for a Group Exercise, Personal Interview and Written Ability Test. SIBM publishes no question list, weightage or 2027 dates on its admission page.",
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
    title:
      "XAT to XLRI: what XLRI says about interviews for PGDM (BM) and (HRM)",
    description:
      "What XLRI Jamshedpur publishes about shortlisting and interviews for XAT 2027 candidates, what it leaves out, and how to prepare for the PGDM (BM) and PGDM (HRM) interview.",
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
      "What FMS Delhi (MBA) and MDI Gurgaon (PGDM) say about their post-CAT selection: weightages, the interview components, centres and what each leaves unpublished.",
    updated: "2026-12-05",
    readingTime: "6 min",
    summary:
      "FMS Delhi's MBA uses a statement-of-purpose discussion, an extempore and a personal interview. MDI's PGDM uses a group discussion, a written analysis test and a PI. Both publish weights; neither publishes questions.",
    sections: [
      {
        id: "fms",
        title: "FMS Delhi MBA",
        paragraphs: [
          "From FMS's information bulletin for the MBA 2026-28 batch (checked 22 November 2026). The bulletin for the next batch may differ, so check FMS's page.",
        ],
        list: [
          "CAT is required; applicants without it are not considered. Shortlisting weights CAT sections VARC 40%, DILR 30%, QA 30%, and women get 5 extra marks for shortlisting.",
          "Final selection weights: weighted CAT score 50%, Class X 10%, Class XII 10%, discussion on statement of purpose 10%, extempore 5%, personal interview 15%.",
          "The statement-of-purpose discussion, extempore and personal interview are each conducted individually for every candidate.",
          "Originals of certificates and mark sheets are checked at the interview.",
          "The bulletin does not state the length, format or language of the three spoken components.",
        ],
      },
      {
        id: "mdi",
        title: "MDI Gurgaon PGDM",
        paragraphs: [
          "From MDI's PGDM admissions page for the 2027-29 batch (checked 22 November 2026). MDI labels the weightages proposed.",
        ],
        list: [
          "A CAT score is required (CAT 2026 for the 2027-29 batch). The online application closed on 28 November 2026.",
          "Stage I shortlists for GD, WAT and PI: CAT 65%, Class X 5%, Class XII 5%, graduation 5%, academic diversity 5%, gender diversity 5%, work experience 10%.",
          "Shortlisted candidates attend the Group Discussion, Written Analysis Test and Personal Interview between February and April 2027 in Bengaluru, Gurugram, Kolkata, Hyderabad, Ahmedabad or Mumbai. MDI marks centres other than Gurugram as tentative.",
          "Stage II final selection: CAT 35%, GD 10%, Written Analysis Test 5%, Behavioural Assessment Test 5%, PI 20%, graduation 5%, work experience 10%, plus small diversity and sports points.",
          "Final selection results are intimated in April 2027, per MDI. The page does not describe the format or duration of the GD, WAT or PI, their language, or documents to bring.",
        ],
      },
      {
        id: "prepare",
        title: "What to prepare (our advice)",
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
      "A day-by-day plan for the week after your IIM or other B-school interview call arrives: read the letter, fix your story, practise the PI and WAT, and prepare logistics.",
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
