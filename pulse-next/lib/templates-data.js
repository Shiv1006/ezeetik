export const SURVEY_TEMPLATES = [
  {
    slug: "employee-satisfaction-survey",
    title: "Employee Satisfaction Survey Template",
    shortTitle: "Employee Satisfaction Survey",
    seoTitle: "Free Employee Satisfaction Survey Template & Questions | EzeeTik",
    seoDescription:
      "Use our free employee satisfaction survey template to measure team morale, role clarity, manager support, and work-life balance anonymously on EzeeTik.",
    category: "Employee Feedback",
    mode: "professional",
    theme: "th-ocean",
    audience: "HR teams, people operations, team leads, and remote managers",
    estimatedTime: "60 seconds",
    intro:
      "Regular employee satisfaction check-ins help teams spot burnout, unclear expectations, and workflow friction before turnover happens. This 6-question template balances quick quantitative ratings with focused workplace diagnostics so employees can respond honestly in about a minute.",
    whenToUse: [
      "Quarterly or bi-annual company pulse checks",
      "Post-reorganization or new leadership transitions",
      "Evaluating remote or hybrid team collaboration",
    ],
    bestPractices: [
      "Keep responses anonymous and communicate clearly how aggregated feedback will be reviewed.",
      "Limit check-in surveys to 5–8 focused questions to avoid survey fatigue.",
      "Share high-level takeaways and at least one concrete action item back with your team within two weeks.",
    ],
    questions: [
      {
        type: "rating",
        text: "Overall, how satisfied are you with your current experience working on our team?",
        required: true,
        options: [],
      },
      {
        type: "single",
        text: "How clear are your weekly priorities and role expectations?",
        required: true,
        options: ["Very clear", "Mostly clear", "Somewhat unclear", "Not clear at all"],
      },
      {
        type: "single",
        text: "How would you rate your current workload and work-life balance?",
        required: true,
        options: ["Sustainable", "Manageable most weeks", "Frequently stretched", "Unsustainable"],
      },
      {
        type: "yesno",
        text: "Do you feel your manager provides timely feedback and support when you need it?",
        required: true,
        options: [],
      },
      {
        type: "single",
        text: "Which area would most improve your day-to-day work experience?",
        required: true,
        options: [
          "Clearer goals & communication",
          "Better tools or processes",
          "More learning & growth opportunities",
          "Stronger cross-team collaboration",
        ],
      },
      {
        type: "longtext",
        text: "What is one specific change leadership could make in the next 30 days to support you better?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "employee-surveys/employee-satisfaction-survey-questions",
      "employee-surveys/employee-engagement-survey-guide",
      "survey-design/anonymous-surveys-complete-guide",
    ],
  },
  {
    slug: "customer-feedback-survey",
    title: "Customer Feedback Survey Template",
    shortTitle: "Customer Feedback Survey",
    seoTitle: "Free Customer Feedback Survey Template (CSAT & NPS) | EzeeTik",
    seoDescription:
      "Collect actionable customer insights with our free customer feedback survey template. Measure CSAT, ease of experience, and NPS in under 60 seconds.",
    category: "Customer Feedback",
    mode: "professional",
    theme: "th-royal",
    audience: "SaaS teams, ecommerce brands, service businesses, and support leads",
    estimatedTime: "45 seconds",
    intro:
      "Understanding why customers stay—or quietly churn—starts with asking clear questions right after key moments. This template combines an overall satisfaction score, Net Promoter Score (0–10), friction discovery, and an optional open comment box.",
    whenToUse: [
      "After a customer completes an order or onboarding milestone",
      "Following a customer support conversation",
      "Quarterly check-ins with active accounts",
    ],
    bestPractices: [
      "Send the survey within 24 hours of the interaction while details are fresh.",
      "Keep required questions quick to tap on mobile devices.",
      "Pair every numeric rating with one optional open-text prompt to uncover context.",
    ],
    questions: [
      {
        type: "rating",
        text: "How satisfied are you with your overall experience with us?",
        required: true,
        options: [],
      },
      {
        type: "nps",
        text: "How likely are you to recommend our product or service to a friend or colleague?",
        required: true,
        options: [],
      },
      {
        type: "single",
        text: "How easy was it to accomplish what you needed today?",
        required: true,
        options: ["Very easy", "Somewhat easy", "Neutral", "Difficult"],
      },
      {
        type: "single",
        text: "What was the main reason you chose us?",
        required: false,
        options: ["Ease of use", "Price & value", "Specific features", "Recommendation from others"],
      },
      {
        type: "longtext",
        text: "If you could improve one thing about your experience, what would it be?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "customer-feedback/customer-feedback-survey-questions",
      "customer-feedback/customer-satisfaction-survey-examples",
      "customer-feedback/how-to-conduct-a-customer-feedback-survey",
    ],
  },
  {
    slug: "student-feedback-survey",
    title: "Student Feedback Survey Template",
    shortTitle: "Student Feedback Survey",
    seoTitle: "Free Student Feedback Survey Template for Courses & Teachers | EzeeTik",
    seoDescription:
      "Gather honest course evaluations and classroom feedback using our free student feedback survey template. Mobile-friendly and anonymous on EzeeTik.",
    category: "Education",
    mode: "professional",
    theme: "th-forest",
    audience: "Teachers, professors, instructional designers, and workshop facilitators",
    estimatedTime: "60 seconds",
    intro:
      "Mid-semester and end-of-course feedback helps instructors adjust pacing, clarify complex topics, and make learning materials more engaging. Students can scan a QR code at the end of class and answer anonymously from their phones.",
    whenToUse: [
      "Mid-term check-ins while there is still time to adjust instruction",
      "End-of-module or end-of-semester course evaluations",
      "Post-workshop or bootcamp session reviews",
    ],
    bestPractices: [
      "Share a QR code during the last 3 minutes of class for maximum participation.",
      "Ask about both pacing and specific learning materials (slides, examples, assignments).",
      "Keep the survey anonymous so students feel comfortable sharing constructive feedback.",
    ],
    questions: [
      {
        type: "rating",
        text: "Overall, how helpful has this course or session been for your learning?",
        required: true,
        options: [],
      },
      {
        type: "single",
        text: "How does the pace of the lessons feel to you?",
        required: true,
        options: ["Too fast", "Just right", "Too slow"],
      },
      {
        type: "yesno",
        text: "Are the assignments and expectations explained clearly?",
        required: true,
        options: [],
      },
      {
        type: "multi",
        text: "Which learning formats help you understand the material best?",
        required: false,
        options: ["Live explanations", "Hands-on exercises", "Written guides & slides", "Recorded walkthroughs"],
      },
      {
        type: "longtext",
        text: "Which topic would you like more review or examples on?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "student-surveys/student-feedback-survey-questions",
      "survey-guides/how-to-improve-survey-response-rates",
    ],
  },
  {
    slug: "product-feedback-survey",
    title: "Product Feedback Survey Template",
    shortTitle: "Product Feedback Survey",
    seoTitle: "Free Product Feedback Survey Template for SaaS & Apps | EzeeTik",
    seoDescription:
      "Validate features, spot usability blockers, and capture roadmap priorities with our free product feedback survey template on EzeeTik.",
    category: "Product Research",
    mode: "professional",
    theme: "th-royal",
    audience: "Product managers, indie makers, UX researchers, and startup founders",
    estimatedTime: "60 seconds",
    intro:
      "Before building your next major feature, verify what actually blocks users today. This template measures perceived value, core workflow satisfaction, missing capabilities, and feature priority without burying respondents in long forms.",
    whenToUse: [
      "After a beta launch or major release",
      "Before planning a quarterly product roadmap",
      "Evaluating activation friction for new signups",
    ],
    bestPractices: [
      "Focus on behavior and real problems rather than hypothetical 'would you pay' questions.",
      "Segment feedback by usage frequency so power users and newcomers are both understood.",
      "Export results to CSV to tag recurring feature requests alongside your team.",
    ],
    questions: [
      {
        type: "single",
        text: "How often do you use the product?",
        required: true,
        options: ["Daily", "Several times a week", "A few times a month", "Just trying it out"],
      },
      {
        type: "rating",
        text: "How well does the product currently solve your primary goal?",
        required: true,
        options: [],
      },
      {
        type: "single",
        text: "Where do you experience the most friction?",
        required: true,
        options: ["Getting started / onboarding", "Finding features", "Speed or reliability", "Missing functionality", "No major friction"],
      },
      {
        type: "yesno",
        text: "Would you be disappointed if this product were no longer available?",
        required: true,
        options: [],
      },
      {
        type: "longtext",
        text: "What single feature or improvement would make this product twice as useful for you?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "customer-feedback/product-feedback-survey-questions",
      "survey-design/open-ended-vs-closed-ended-questions",
    ],
  },
  {
    slug: "event-feedback-survey",
    title: "Event Feedback Survey Template",
    shortTitle: "Event Feedback Survey",
    seoTitle: "Free Event Feedback Survey Template for Webinars & Conferences | EzeeTik",
    seoDescription:
      "Collect post-event attendee ratings on speakers, schedule, and logistics with our free event feedback survey template on EzeeTik.",
    category: "Business",
    mode: "social",
    theme: "th-sunset",
    audience: "Event organizers, webinar hosts, community managers, and conference teams",
    estimatedTime: "45 seconds",
    intro:
      "Post-event feedback is most accurate immediately after the final session ends. Display a QR code on the closing screen or send the link in your thank-you message to measure session quality, pacing, and future topic demand.",
    whenToUse: [
      "Immediately after webinars, meetups, or live workshops",
      "Multi-day conferences and community summits",
      "Internal company all-hands or offsites",
    ],
    bestPractices: [
      "Put the QR code on your final presentation slide while attendees are still engaged.",
      "Set a 15-day deadline so feedback stays tied to the specific event.",
      "Ask what topics attendees want next to seed your future agenda.",
    ],
    questions: [
      {
        type: "rating",
        text: "How would you rate the event overall?",
        required: true,
        options: [],
      },
      {
        type: "nps",
        text: "How likely are you to attend another event hosted by us?",
        required: true,
        options: [],
      },
      {
        type: "single",
        text: "How was the length and pacing of the sessions?",
        required: true,
        options: ["Too short", "Just right", "Too long"],
      },
      {
        type: "single",
        text: "What was the most valuable part of the event?",
        required: true,
        options: ["Keynote / main talks", "Practical examples & Q&A", "Networking with attendees", "Takeaway resources"],
      },
      {
        type: "longtext",
        text: "What topic or speaker format would you love to see at our next event?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "survey-guides/event-feedback-survey-questions",
      "survey-guides/how-to-improve-survey-response-rates",
    ],
  },
  {
    slug: "market-research-survey",
    title: "Market Research Survey Template",
    shortTitle: "Market Research Survey",
    seoTitle: "Free Market Research Survey Template & Questionnaire | EzeeTik",
    seoDescription:
      "Validate audience needs, buying criteria, and current alternatives with our free market research survey template on EzeeTik.",
    category: "Market Research",
    mode: "professional",
    theme: "th-minimal",
    audience: "Marketers, founders, researchers, and small business owners",
    estimatedTime: "60 seconds",
    intro:
      "Good market research reveals how people currently solve a problem, what frustrates them about existing options, and what criteria actually drive their buying decisions. Use this clean questionnaire to gather structured buyer insights.",
    whenToUse: [
      "Exploring a new product category or service offering",
      "Refining messaging, positioning, and value propositions",
      "Understanding why prospects choose alternatives",
    ],
    bestPractices: [
      "Avoid leading questions that nudge respondents toward praising your idea.",
      "Ask about past and current behavior rather than vague future intentions.",
      "Export results to CSV to compare responses across audience segments.",
    ],
    questions: [
      {
        type: "single",
        text: "How are you currently handling this workflow or need?",
        required: true,
        options: ["Dedicated software tool", "Spreadsheets or documents", "Manual / ad-hoc process", "Not solving it yet"],
      },
      {
        type: "single",
        text: "What is the biggest frustration with your current approach?",
        required: true,
        options: ["Takes too much time", "Too expensive", "Too complicated to set up", "Missing key capabilities", "No major frustration"],
      },
      {
        type: "multi",
        text: "Which factors matter most when choosing a new solution?",
        required: true,
        options: ["Ease of use", "Transparent pricing", "Speed & reliability", "Privacy & security", "Templates & examples"],
      },
      {
        type: "rating",
        text: "How urgent is solving this problem for you over the next 3 months?",
        required: true,
        options: [],
      },
      {
        type: "longtext",
        text: "In your own words, what would an ideal solution look like?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "market-research/market-research-survey-examples",
      "survey-design/how-to-write-effective-survey-questions",
    ],
  },
  {
    slug: "website-feedback-survey",
    title: "Website Feedback Survey Template",
    shortTitle: "Website Feedback Survey",
    seoTitle: "Free Website Feedback Survey Template for UX & Conversion | EzeeTik",
    seoDescription:
      "Identify navigation confusion, missing content, and conversion blockers using our free website feedback survey template on EzeeTik.",
    category: "Technology",
    mode: "professional",
    theme: "th-ocean",
    audience: "Web designers, UX specialists, content marketers, and ecommerce owners",
    estimatedTime: "45 seconds",
    intro:
      "Analytics tell you where visitors leave a page—website feedback surveys tell you why. Use this template to find out whether visitors found what they came for, what felt unclear, and what stopped them from taking action.",
    whenToUse: [
      "After redesigning a homepage, pricing page, or documentation hub",
      "When bounce rates or drop-offs spike on key landing pages",
      "Testing clarity of product messaging and calls-to-action",
    ],
    bestPractices: [
      "Keep the survey under 5 questions so visitors actually finish it.",
      "Ask about the visitor's primary goal first to contextualize their usability rating.",
      "Review open-text answers weekly for specific broken flows or missing answers.",
    ],
    questions: [
      {
        type: "single",
        text: "What was your main goal on our website today?",
        required: true,
        options: ["Learn how the product works", "Find pricing or plan info", "Read guides or documentation", "Get support", "Other"],
      },
      {
        type: "yesno",
        text: "Were you able to find everything you were looking for?",
        required: true,
        options: [],
      },
      {
        type: "rating",
        text: "How easy was it to navigate and understand our website?",
        required: true,
        options: [],
      },
      {
        type: "longtext",
        text: "Was anything confusing, missing, or harder to find than expected?",
        required: false,
        options: [],
      },
    ],
    relatedBlogSlugs: [
      "customer-feedback/website-feedback-survey-questions",
      "survey-design/how-to-write-effective-survey-questions",
    ],
  },
];

export function getTemplateBySlug(slug) {
  return SURVEY_TEMPLATES.find((t) => t.slug === slug) || null;
}
