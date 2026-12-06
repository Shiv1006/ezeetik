export const FEATURES = [
  {
    slug: "online-survey-maker",
    title: "Online Survey Maker & Visual Builder",
    seoTitle: "Free Online Survey Maker & Visual Builder | EzeeTik",
    seoDescription:
      "Build interactive online surveys in minutes with EzeeTik. Customize themes, set survey deadlines, preview all questions, and autosave drafts effortlessly.",
    summary:
      "Create structured questionnaires with autosave drafts, custom visual themes, required question controls, and automated closing deadlines.",
    highlights: [
      "Autosave draft editor that protects your edits as you type",
      "6 built-in visual accent themes (Royal, Ocean, Sunset, Forest, Minimal, Dark)",
      "Social and Professional survey modes tailored to your audience",
      "15-day, 30-day, or custom date-and-time closing deadlines",
      "All-questions preview mode before publishing your survey live",
      "One-click survey duplication to reuse proven structures",
    ],
    sections: [
      {
        heading: "Focused survey creation without clutter",
        body: "Many form builders overwhelm new creators with dozens of nested menus before they write a single question. EzeeTik starts with a clean setup flow—title, description, category, mode, theme, and deadline—then opens a three-panel visual builder where you can add, reorder, duplicate, and refine questions with real-time autosave.",
      },
      {
        heading: "Preview every question before you publish",
        body: "Before sharing a survey link with customers, employees, or students, you can open the built-in All Questions Preview mode. It displays every prompt, choice option, rating scale, and required indicator together so you can catch typos or unclear wording before collecting live responses.",
      },
      {
        heading: "Automatic survey deadlines",
        body: "Time-bound feedback projects—such as post-event evaluations or quarterly team check-ins—benefit from clear cutoffs. EzeeTik lets you set a 15-day, 30-day, or exact custom closing date and time. Once a published survey passes its deadline, it automatically displays a clean closed state and stops accepting submissions.",
      },
    ],
    faqs: [
      {
        question: "Can I edit a survey after publishing it?",
        answer:
          "Once a survey is published on EzeeTik, its questions are locked so that response statistics remain consistent for all respondents. You can duplicate any survey into a new draft anytime if you want to run an updated version.",
      },
      {
        question: "How many questions can I add in the standard builder?",
        answer:
          "The standard survey flow requires at least 3 questions and supports up to 10 questions to keep completion rates high on desktop and mobile.",
      },
    ],
    relatedTemplates: ["customer-feedback-survey", "employee-satisfaction-survey"],
  },
  {
    slug: "survey-sharing",
    title: "One-Tap Survey Sharing, QR Codes & Story Cards",
    seoTitle: "Share Surveys via Link, WhatsApp, QR Code & Story Cards | EzeeTik",
    seoDescription:
      "Distribute your online survey everywhere with EzeeTik. Share direct links, WhatsApp, Telegram, LinkedIn, X, scannable QR codes, and downloadable PNG cards.",
    summary:
      "Reach respondents wherever they already spend time using clean links, social share shortcuts, print-ready QR codes, and downloadable PNG share cards.",
    highlights: [
      "Clean, short shareable survey URLs (/s/slug) with no login required to answer",
      "One-tap sharing buttons for WhatsApp, Telegram, X (Twitter), Facebook, LinkedIn, Email, and SMS",
      "Instant QR code generator for classrooms, events, receipts, and printed flyers",
      "Downloadable PNG share cards generated directly in your browser",
      "Built-in share counter and respondent post-completion share prompts",
    ],
    sections: [
      {
        heading: "Zero-friction answering on mobile and desktop",
        body: "High drop-off rates often happen when respondents are forced to sign in or pinch-zoom across cramped spreadsheets. Every published EzeeTik survey opens in a clean, one-question-at-a-time interface with keyboard and touch-friendly buttons—and respondents never need an account.",
      },
      {
        heading: "QR codes for classrooms, events, and physical spaces",
        body: "Every published survey automatically includes a crisp QR code in the Share modal. Speakers can drop it onto a closing slide, teachers can display it on a projector, and retail or hospitality teams can print it on counter cards or receipts.",
      },
      {
        heading: "Downloadable social story cards",
        body: "Need a visual to post in a group chat or social update? EzeeTik renders a ready-to-download PNG share card featuring your survey title, question count, estimated completion time, and direct URL.",
      },
    ],
    faqs: [
      {
        question: "Do respondents need the EzeeTik app or an account?",
        answer:
          "No. Anyone with your link or QR code can open the survey in any modern mobile or desktop web browser and submit answers immediately.",
      },
      {
        question: "Are legacy shared survey links still supported?",
        answer:
          "Yes. EzeeTik automatically redirects legacy hash-based shared links (#/s/slug) to the modern /s/slug URL so existing links continue working.",
      },
    ],
    relatedTemplates: ["event-feedback-survey", "student-feedback-survey"],
  },
  {
    slug: "survey-analytics",
    title: "Live Survey Analytics & CSV Export",
    seoTitle: "Real-Time Survey Analytics, NPS & CSV Export | EzeeTik",
    seoDescription:
      "Track live survey responses, 7-day completion trends, average completion time, NPS scores, keyword themes, and export structured CSV reports on EzeeTik.",
    summary:
      "Turn raw survey submissions into readable charts, response-rate metrics, NPS breakdowns, keyword themes, and clean CSV spreadsheets.",
    highlights: [
      "Total responses, shares, view-to-response conversion rate, and average completion time",
      "7-day daily response trend sparkline",
      "Option-by-option response counts and percentage bars",
      "Automatic star rating averages and 0–10 NPS Promoters / Passive / Detractors readout",
      "Top recurring keyword tags and sample quotes for open-text responses",
      "One-click structured CSV summary export for Excel or Google Sheets",
    ],
    sections: [
      {
        heading: "Understand performance at a glance",
        body: "Your private results dashboard tracks four essential metrics at the top: total completed responses, average completion duration in seconds, total shares, and view-to-response conversion rate. A 7-day sparkline helps you see when outreach emails or social posts drove spikes in participation.",
      },
      {
        heading: "Accurate question breakdowns and NPS",
        body: "Single choice, multiple choice, dropdown, and Yes/No questions display sorted progress bars with exact counts and percentages. Five-star rating questions show average scores and per-star distribution, while 0–10 Net Promoter Score (NPS) questions automatically highlight Promoters, Passive, and Detractor segments.",
      },
      {
        heading: "Public peek results vs. private owner responses",
        body: "If you want to share aggregated poll trends publicly, the /peek route shows choice distributions and rating averages while keeping open-ended written text answers private to the survey owner.",
      },
    ],
    faqs: [
      {
        question: "Who can see open-ended text answers?",
        answer:
          "Written short-text, long-text, number, and email answers are strictly private to the signed-in survey owner inside the /results dashboard and are never exposed on the public /peek results page.",
      },
      {
        question: "How is the CSV export structured?",
        answer:
          "The CSV export generates a UTF-8 spreadsheet-ready summary listing each question alongside its options, response counts, and percentages so you can open it cleanly in Excel or Google Sheets.",
      },
    ],
    relatedTemplates: ["product-feedback-survey", "market-research-survey"],
  },
  {
    slug: "survey-question-types",
    title: "Survey Question Types Guide",
    seoTitle: "10 Survey Question Types Explained | EzeeTik",
    seoDescription:
      "Explore all 10 question types supported by EzeeTik: single choice, multiple choice, Yes/No, dropdown, star rating, NPS 0-10, short text, long text, number, and email.",
    summary:
      "Choose the right question format for every goal—from fast one-tap polls to structured 0–10 NPS and open-ended feedback.",
    highlights: [
      "Single choice, Multiple choice, and Dropdown for structured categorical data",
      "Yes / No binary prompts for quick screening and clarity checks",
      "5-Star Rating and NPS (0–10) scales for satisfaction and loyalty measurement",
      "Short Text and Long Text boxes for qualitative explanations and ideas",
      "Validated Number and Email inputs when quantitative or follow-up data is needed",
    ],
    sections: [
      {
        heading: "Choosing between fast-tap and open-ended formats",
        body: "In EzeeTik's live survey experience, single-choice, Yes/No, dropdown, and 5-star rating questions can auto-advance as soon as the respondent taps an answer—making short questionnaires feel effortless on mobile. Multiple-choice, NPS, and text questions wait for the respondent to review and click Next.",
      },
      {
        heading: "When to use each question type",
        body: "Use Single Choice or Yes/No for mutually exclusive decisions, Multiple Choice when respondents can pick several options, Star Rating for quick experience checks, NPS (0–10) for benchmark loyalty tracking, and Long Text sparingly at the end to capture the 'why' behind the score.",
      },
    ],
    faqs: [
      {
        question: "Which question types auto-advance when tapped?",
        answer:
          "Single choice, dropdown, Yes/No, and 5-star rating questions automatically advance to the next question after a brief visual confirmation, keeping momentum high.",
      },
      {
        question: "Can I make specific questions optional?",
        answer:
          "Yes. Every question in the builder has a Required toggle so you can make core rating questions mandatory while leaving open-ended comment prompts optional.",
      },
    ],
    relatedTemplates: ["website-feedback-survey", "customer-feedback-survey"],
  },
];

export function getFeatureBySlug(slug) {
  return FEATURES.find((f) => f.slug === slug) || null;
}
