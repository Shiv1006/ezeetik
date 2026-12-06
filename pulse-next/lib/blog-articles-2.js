export const BLOG_ARTICLES_PART_2 = [
  {
    slug: "anonymous-surveys-complete-guide",
    categorySlug: "survey-design",
    category: "Survey Design",
    title: "Anonymous Surveys: A Complete Guide to Honest Feedback",
    seoTitle: "Anonymous Surveys: Complete Guide & Best Practices | EzeeTik",
    seoDescription:
      "Learn when to run anonymous surveys, how anonymity improves candor in workplace and classroom feedback, and how to design surveys that protect respondent privacy.",
    excerpt:
      "When and how to use anonymous surveys to earn respondent trust, avoid self-censorship, and collect accurate workplace or community insights.",
    author: { name: "EzeeTik Editorial Team", role: "Survey Methodology Guides" },
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["anonymous surveys", "survey privacy", "honest feedback"],
    status: "published",
    relatedTemplateSlug: "employee-satisfaction-survey",
    relatedSlugs: [
      "employee-surveys/employee-satisfaction-survey-questions",
      "student-surveys/student-feedback-survey-questions",
      "survey-design/how-to-write-effective-survey-questions",
    ],
    sections: [
      {
        heading: "What makes a survey genuinely anonymous?",
        paragraphs: [
          "An anonymous survey collects opinions without attaching names, email addresses, or account logins to individual answers. On EzeeTik, published surveys allow anyone with the link to respond without creating an account or signing in, keeping participation low-friction and private.",
          "However, technical anonymity is only half the equation. If a 6-person company asks for department, tenure, and location alongside open-ended comments, respondents may still feel identifiable. True anonymity requires thoughtful question design too.",
        ],
      },
      {
        heading: "When anonymity matters most vs. when attribution helps",
        table: {
          headers: ["Scenario", "Recommended Approach", "Why"],
          rows: [
            ["Employee satisfaction & manager feedback", "Anonymous", "Prevents fear of retaliation and surfaces real morale issues."],
            ["Student course evaluations", "Anonymous", "Encourages honest pacing and clarity critiques."],
            ["Sensitive health, finance, or lifestyle polls", "Anonymous", "Reduces social desirability bias."],
            ["Support ticket follow-up requiring a fix", "Identified or Optional Email", "Teams need to know which account needs help."],
            ["Beta waitlist or prize draw", "Optional Email at End", "Keeps feedback candid while letting volunteers opt in."],
          ],
        },
      },
      {
        heading: "How to earn respondent trust before they start",
        list: [
          "State clearly in the survey description whether answers are anonymous and whether any email field is omitted or optional.",
          "Avoid unnecessary demographic questions in small groups where combinations could single someone out.",
          "Keep public result sharing (/peek) focused on aggregated choice counts and ratings—EzeeTik automatically keeps written text answers private to the survey owner.",
          "Act visibly on aggregated themes so participants see their candor leads to improvements.",
        ],
      },
    ],
  },
  {
    slug: "open-ended-vs-closed-ended-questions",
    categorySlug: "survey-design",
    category: "Survey Design",
    title: "Open-Ended vs Closed-Ended Survey Questions: When to Use Each",
    seoTitle: "Open-Ended vs Closed-Ended Survey Questions | EzeeTik",
    seoDescription:
      "Compare open-ended and closed-ended survey questions with clear examples, pros and cons, and how to combine both for higher completion rates.",
    excerpt:
      "Understand the strengths and tradeoffs of open-ended and closed-ended questions—and the proven ratio for surveys people actually finish.",
    author: { name: "EzeeTik Editorial Team", role: "Survey Methodology Guides" },
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["open-ended questions", "closed-ended questions", "survey design"],
    status: "published",
    relatedTemplateSlug: "product-feedback-survey",
    relatedSlugs: [
      "survey-design/how-to-write-effective-survey-questions",
      "survey-design/anonymous-surveys-complete-guide",
      "survey-guides/how-to-improve-survey-response-rates",
    ],
    sections: [
      {
        heading: "Closed-ended questions: fast to answer, easy to chart",
        paragraphs: [
          "Closed-ended questions give respondents a fixed set of choices or a numeric scale—such as single choice, multiple choice, Yes/No, dropdown, 5-star ratings, or NPS (0–10). Because tapping an option takes one second on a phone, completion rates stay high and results turn cleanly into bar charts and percentages.",
        ],
      },
      {
        heading: "Open-ended questions: rich context, higher effort",
        paragraphs: [
          "Open-ended questions (short text and long text) let respondents explain thoughts in their own words. They uncover nuances, exact phrasing, and unexpected issues you never thought to list as multiple-choice options. The tradeoff is typing effort—especially on mobile—and extra analysis time.",
        ],
      },
      {
        heading: "Side-by-side comparison",
        table: {
          headers: ["Dimension", "Closed-Ended Questions", "Open-Ended Questions"],
          rows: [
            ["Respondent effort", "Very low (one tap)", "Moderate to high (requires typing)"],
            ["Best for", "Measuring trends, comparing segments, benchmarks", "Discovering root causes, ideas, and exact user language"],
            ["Analysis speed", "Instant counts, averages, and percentages", "Requires reading responses or reviewing keyword themes"],
            ["Completion impact", "Minimal drop-off", "Higher drop-off if overused or marked required"],
          ],
        },
      },
      {
        heading: "The winning pattern: Quantify first, clarify last",
        paragraphs: [
          "A reliable structure for 5-question surveys is 4 closed-ended questions followed by 1 optional open-ended question at the end. For instance, ask a 5-star rating and two single-choice diagnostic questions first, then finish with: 'What is one thing we could improve?' Respondents who are in a hurry can submit cleanly, while people with strong context have space to share it.",
        ],
      },
    ],
  },
  {
    slug: "market-research-survey-examples",
    categorySlug: "market-research",
    category: "Market Research",
    title: "Market Research Survey Examples & Questions That Uncover Real Demand",
    seoTitle: "Market Research Survey Examples & Question Templates | EzeeTik",
    seoDescription:
      "Explore practical market research survey examples for audience discovery, competitor positioning, pricing perception, and brand awareness.",
    excerpt:
      "Four complete market research survey examples—from audience discovery to pricing checks—with unbiased question wording you can adapt today.",
    author: { name: "EzeeTik Editorial Team", role: "Market Research Guides" },
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    tags: ["market research", "survey examples", "audience research"],
    status: "published",
    relatedTemplateSlug: "market-research-survey",
    relatedSlugs: [
      "survey-design/how-to-write-effective-survey-questions",
      "customer-feedback/product-feedback-survey-questions",
    ],
    sections: [
      {
        heading: "Example 1: Problem & Current Alternative Discovery",
        paragraphs: [
          "Use this mini-survey before building a new product or service line to confirm how people handle the problem today.",
        ],
        list: [
          "How do you currently manage [task]? (Dedicated software / Spreadsheets / Manual process / Don't track it)",
          "How often does this task come up in a typical month? (Daily / Weekly / Monthly / Rarely)",
          "What frustrates you most about your current method?",
          "How urgent is improving this workflow for you? (1–5 rating)",
        ],
      },
      {
        heading: "Example 2: Target Buyer Criteria & Positioning",
        list: [
          "Which three factors matter most when comparing options in this category? (Multiple choice)",
          "Which statement best describes your primary goal?",
          "Where do you typically look first when researching tools like this?",
          "What nearly stopped you from trying a new provider last time?",
        ],
      },
      {
        heading: "Example 3: Concept & Feature Validation",
        list: [
          "How clearly does this description explain what the offering does? (1–5 stars)",
          "Which of these capabilities would you actually use in your weekly routine?",
          "What is missing that you would expect from a solution in this space?",
        ],
      },
      {
        heading: "Example 4: Brand & Content Awareness",
        list: [
          "How did you first hear about us?",
          "Before today, how familiar were you with our brand?",
          "Which problem do you associate most closely with our name?",
        ],
      },
      {
        heading: "Avoid the #1 market research trap: leading questions",
        paragraphs: [
          "Asking 'How much would you love an ultra-fast AI dashboard?' biases respondents toward flattering answers. Keep wording neutral ('How useful would automated weekly summaries be in your workflow?') and always include a 'Not needed' or 'No major frustration' option.",
        ],
      },
    ],
  },
  {
    slug: "how-to-improve-survey-response-rates",
    categorySlug: "survey-guides",
    category: "Survey Guides",
    title: "How to Improve Survey Response Rates: 10 Practical Tactics",
    seoTitle: "How to Improve Survey Response Rates (10 Proven Tactics) | EzeeTik",
    seoDescription:
      "Boost survey completion and response rates with shorter questionnaires, clear time estimates, mobile-friendly design, QR codes, and better invitation copy.",
    excerpt:
      "Actionable ways to get more people to open, start, and finish your online surveys—without spamming your audience.",
    author: { name: "EzeeTik Editorial Team", role: "Survey Optimization Guides" },
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    tags: ["survey response rate", "survey completion", "survey tips"],
    status: "published",
    relatedTemplateSlug: "customer-feedback-survey",
    relatedSlugs: [
      "survey-guides/how-to-create-an-online-survey-for-free",
      "survey-design/how-to-write-effective-survey-questions",
      "survey-design/open-ended-vs-closed-ended-questions",
    ],
    sections: [
      {
        heading: "1. Respect your respondent's time upfront",
        paragraphs: [
          "Tell people honestly how many questions are inside and roughly how long it takes ('4 questions · ~45 seconds'). EzeeTik automatically displays question count and estimated seconds on the survey intro card so visitors know what to expect before clicking Start.",
        ],
      },
      {
        heading: "2. Cut every non-essential question",
        paragraphs: [
          "Every extra question adds friction. If you wouldn't change a decision based on a question's answer, remove it. Aim for 3 to 7 focused questions whenever possible.",
        ],
      },
      {
        heading: "3. Lead with an effortless first question",
        paragraphs: [
          "Never open a survey with a blank paragraph text box. Start with an easy single-tap rating or choice question. Once someone answers Question 1, they are far more likely to finish Questions 2 through 5.",
        ],
      },
      {
        heading: "4. Make open-ended questions optional",
        paragraphs: [
          "Forcing mobile users to type a paragraph before submitting causes immediate drop-offs. Mark core metrics required and leave written comment fields optional.",
        ],
      },
      {
        heading: "5. Remove account walls and distribute where people already are",
        list: [
          "Never force respondents to create an account just to answer a 30-second poll.",
          "Send the direct link in the channel where your audience already interacts—WhatsApp groups, Slack channels, post-purchase emails, or closing event slides via QR code.",
          "Include a clear deadline (such as 15 days) to create a natural reason to answer promptly rather than saving the tab for later.",
          "Send one polite reminder a few days before the survey closes, mentioning how quickly it takes.",
          "Share back a brief summary of what you learned or changed so people know their input actually mattered.",
        ],
      },
    ],
  },
  {
    slug: "event-feedback-survey-questions",
    categorySlug: "survey-guides",
    category: "Survey Guides",
    title: "Event Feedback Survey Questions for Webinars, Workshops & Conferences",
    seoTitle: "Event Feedback Survey Questions & Examples | EzeeTik",
    seoDescription:
      "Ask the right post-event feedback survey questions after webinars, workshops, and conferences to measure speaker quality, logistics, and future topic ideas.",
    excerpt:
      "Ready-to-use post-event questions covering overall satisfaction, speaker clarity, pacing, logistics, and next-event topics.",
    author: { name: "EzeeTik Editorial Team", role: "Event & Community Guides" },
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-01",
    readingMinutes: 6,
    tags: ["event feedback", "webinar survey", "conference survey"],
    status: "published",
    relatedTemplateSlug: "event-feedback-survey",
    relatedSlugs: [
      "survey-guides/how-to-improve-survey-response-rates",
      "survey-design/how-to-write-effective-survey-questions",
    ],
    sections: [
      {
        heading: "Collect feedback before attendees leave the room (or tab)",
        paragraphs: [
          "Response rates drop sharply 48 hours after an event ends. Put your EzeeTik QR code on the closing slide for in-person sessions or drop the direct survey link into the webinar chat five minutes before wrapping up.",
        ],
      },
      {
        heading: "Essential post-event questions",
        list: [
          "1. Overall, how satisfied were you with the event? (1–5 stars)",
          "2. How likely are you to attend our next event or recommend it to a colleague? (0–10 NPS)",
          "3. Did the event match the description and expectations set before you registered?",
          "4. How was the length and pacing of the agenda? (Too short / Just right / Too long)",
          "5. Which session or segment was most valuable to you?",
          "6. How would you rate the clarity and preparation of the speakers?",
          "7. For online events: Did you experience any audio, video, or link access issues?",
          "8. For in-person events: How satisfied were you with the venue, signage, and schedule?",
          "9. What topic, format, or speaker would you like us to cover next?",
          "10. Any additional suggestions to make our next event even better?",
        ],
      },
    ],
  },
];
