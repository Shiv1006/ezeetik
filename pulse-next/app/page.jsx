import Link from "next/link";
import {
  buildMetadata,
  faqSchema,
  organizationSchema,
  softwareApplicationSchema,
  websiteSchema,
} from "@/lib/seo";
import { fetchPublishedSurveysServer } from "@/lib/server-data";
import MiniSurvey from "@/components/MiniSurvey";
import MotionReveal from "@/components/MotionReveal";
import SurveyCard from "@/components/SurveyCard";
import JsonLd from "@/components/JsonLd";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Flame,
  GraduationCap,
  HelpCircle,
  LayoutTemplate,
  ListChecks,
  MessageSquareHeart,
  Rocket,
  Share2,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Free Online Survey Maker | Create & Share Surveys - EzeeTik",
  description:
    "Create free online surveys with EzeeTik. Build questionnaires, collect feedback, share surveys and explore useful templates for customers, students and employees.",
  path: "/",
});

const MARQUEE = [
  "Customer feedback",
  "Employee satisfaction",
  "Student surveys",
  "Product research",
  "Market research",
  "Event feedback",
  "Website feedback",
  "NPS tracking",
  "Interactive polls",
];

const POPULAR_TEMPLATES = [
  {
    slug: "customer-feedback-survey",
    title: "Customer Feedback Survey",
    desc: "Measure overall satisfaction, ease of experience, and Net Promoter Score (NPS) after a purchase or support interaction.",
    tag: "Customer Experience",
  },
  {
    slug: "employee-satisfaction-survey",
    title: "Employee Satisfaction Survey",
    desc: "Check team morale, workload balance, manager support, and workplace clarity with anonymous feedback questions.",
    tag: "HR & Teams",
  },
  {
    slug: "student-feedback-survey",
    title: "Student Feedback Survey",
    desc: "Gather honest course evaluations, pacing feedback, and learning resource suggestions from students.",
    tag: "Education",
  },
  {
    slug: "product-feedback-survey",
    title: "Product Feedback Survey",
    desc: "Validate new features, spot usability friction, and prioritize your product roadmap directly from user input.",
    tag: "Product",
  },
  {
    slug: "event-feedback-survey",
    title: "Event Feedback Survey",
    desc: "Evaluate sessions, speakers, logistics, and attendee satisfaction right after a workshop, conference, or webinar.",
    tag: "Events",
  },
  {
    slug: "market-research-survey",
    title: "Market Research Survey",
    desc: "Understand buyer preferences, pricing sensitivity, and unmet needs before launching a product or campaign.",
    tag: "Research",
  },
];

const HOME_FAQS = [
  {
    question: "Is EzeeTik free to create and share online surveys?",
    answer:
      "Yes. You can create a free account on EzeeTik, build surveys with up to 10 questions in the standard builder, customize visual themes, set deadlines, share links or QR codes, and view live analytics with CSV export at no cost.",
  },
  {
    question: "Do people need an account to answer my survey?",
    answer:
      "No. Respondents can open your shared survey link on desktop or mobile and submit their answers immediately without creating an account or signing in.",
  },
  {
    question: "What question types does EzeeTik support?",
    answer:
      "EzeeTik supports 10 question types across its survey engine and importer: single choice, multiple choice, Yes/No, dropdown, short text, long text, 5-star rating, NPS (0–10), number, and email.",
  },
  {
    question: "How can I share my survey with respondents?",
    answer:
      "Once you publish a survey, you get a direct shareable link plus one-tap sharing buttons for WhatsApp, Telegram, X (Twitter), Facebook, LinkedIn, Email, and SMS, along with a scannable QR code and downloadable PNG share cards.",
  },
  {
    question: "Can I export my survey results?",
    answer:
      "Yes. From your survey results dashboard, you can inspect 7-day response trends, per-question breakdowns, star rating averages, NPS scores, and keyword themes, and download a structured summary CSV file.",
  },
  {
    question: "Can I set a closing date or deadline for a survey?",
    answer:
      "Yes. You can configure a 15-day, 30-day, or custom date-and-time deadline when creating or editing a draft survey. Once the deadline passes, the survey automatically closes to new responses.",
  },
];

export default async function HomePage() {
  const { surveys: pub, counts } = await fetchPublishedSurveysServer({ revalidate: 60 });

  const getCount = (id) => (typeof counts[id] === "number" ? counts[id] : 0);
  const rank = (s) => {
    const r = getCount(s.id);
    const ageH = Math.max(0, (Date.now() - s.createdAt) / 3600000);
    return r * 3 + (s.shares || 0) * 5 + Math.max(0, 48 - ageH) * 2 - r * ageH * 0.05;
  };

  const trending = [...pub].sort((a, b) => rank(b) - rank(a)).slice(0, 3);
  const totalShares = pub.reduce((n, s) => n + (s.shares || 0), 0);
  const totalResp = pub.reduce((n, s) => n + getCount(s.id), 0);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          softwareApplicationSchema(),
          faqSchema(HOME_FAQS),
        ]}
      />

      {/* 1. Hero Section */}
      <section className="hero">
        <div className="mesh" />
        <div className="grid-bg" />
        <div className="wrap hero-grid">
          <div>
            <span className="pill">
              <b>Free Survey Maker</b>
              {pub.length > 0
                ? `${pub.length} public surveys · ${totalResp} responses`
                : "Fast, mobile-first online questionnaires"}
            </span>
            <h1 className="display">
              Create Free Online Surveys and Collect{" "}
              <span className="grad-text">Meaningful Feedback</span>
            </h1>
            <p className="lead">
              EzeeTik is a free online survey maker built for speed and clarity. Build clean,
              mobile-friendly questionnaires, share them via link or QR code, and review live
              response analytics without clutter.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-p btn-lg" href="/create">
                Create Your Free Survey <ArrowRight size={16} strokeWidth={1.65} aria-hidden="true" />
              </Link>
              <Link className="btn btn-g btn-lg" href="/survey-templates">
                Explore Survey Templates
              </Link>
            </div>
            <div className="trust">
              <span>No signup to answer</span>
              <span>One-tap QR &amp; social sharing</span>
              <span>Live results &amp; CSV export</span>
            </div>
          </div>

          <div className="stage">
            <div className="stage-orbit" aria-hidden="true" />
            <div className="float f1">
              <i><Flame size={14} strokeWidth={1.65} aria-hidden="true" /></i>Interactive format
            </div>
            <div className="card mini-survey">
              <span className="chip cat">
                <Zap size={13} strokeWidth={1.65} aria-hidden="true" /> Live interactive demo — try it
              </span>
              <div id="mini-q">
                <MiniSurvey />
              </div>
            </div>
            <div className="float f2">
              <i><TrendingUp size={14} strokeWidth={1.65} aria-hidden="true" /></i>
              {totalResp > 0 ? `${totalResp} responses recorded` : "Real-time response tracking"}
            </div>
            <div className="float f3">
              <i><Share2 size={14} strokeWidth={1.65} aria-hidden="true" /></i>
              {totalShares > 0 ? `Shared ${totalShares}×` : "Instant link & QR sharing"}
            </div>
          </div>
        </div>
      </section>

      <div className="strip" aria-label="Popular survey categories">
        <div className="strip-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <Link key={`${m}-${i}`} href={`/discover?q=${encodeURIComponent(m)}`}>{m}</Link>
          ))}
        </div>
      </div>

      {/* 2. Clear Product Explanation & 3. Core Product Features */}
      <section className="wrap sec" aria-labelledby="features-heading">
        <MotionReveal>
          <div className="sec-head center">
            <h2 id="features-heading" className="sec-title">
              Everything you need to build, share, and analyze surveys
            </h2>
            <p className="sec-sub">
              Whether you are gathering customer feedback, running an employee pulse check, or polling
              a classroom, EzeeTik keeps survey creation focused and fast.
            </p>
          </div>

          <div className="bento">
            <Link href="/features/survey-sharing" className="card tile col t1">
              <div className="deco" />
              <div className="share-row" aria-hidden="true">
                <span><Share2 size={14} strokeWidth={1.65} /></span>
                <span>WhatsApp</span>
                <span>X</span>
                <span>in</span>
                <span>QR</span>
              </div>
              <span className="big-ic" aria-hidden="true"><Rocket size={22} strokeWidth={1.6} /></span>
              <h3>Share everywhere in one tap</h3>
              <p>
                Distribute surveys via direct link, WhatsApp, Telegram, LinkedIn, X, Email, SMS,
                scannable QR codes, or downloadable PNG story cards.
              </p>
            </Link>

            <Link href="/features/online-survey-maker" className="card tile t2">
              <span className="big-ic" aria-hidden="true"><Zap size={22} strokeWidth={1.6} /></span>
              <h3>Visual survey builder</h3>
              <p>
                Draft questions with autosave, custom themes, required toggles, and optional closing
                deadlines.
              </p>
            </Link>

            <Link href="/features/survey-question-types" className="card tile t3">
              <span className="big-ic" aria-hidden="true"><ListChecks size={22} strokeWidth={1.6} /></span>
              <h3>10 question types</h3>
              <p>
                Combine single choice, multiple choice, Yes/No, star ratings, NPS (0–10), and text
                inputs.
              </p>
            </Link>

            <Link href="/features/survey-analytics" className="card tile analytics-card t4">
              <div className="mini-bars-wrap" aria-hidden="true">
                <svg className="mini-trend" viewBox="0 0 118 18">
                  <path d="M2 15 Q 24 14, 38 10 T 76 7 T 116 2" />
                </svg>
                <div className="mini-bars">
                  {[28, 44, 36, 58, 48, 70, 92].map((h, i) => (
                    <i key={i} style={{ height: h + "%" }} />
                  ))}
                </div>
              </div>
              <span className="big-ic" aria-hidden="true"><BarChart3 size={22} strokeWidth={1.6} /></span>
              <h3>Live results &amp; CSV export</h3>
              <p>
                Track total responses, average completion time, 7-day response trends, NPS scores,
                and export question summaries to CSV anytime.
              </p>
            </Link>
          </div>

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <Link className="btn btn-g" href="/features">
              Explore all EzeeTik features <ArrowRight size={16} strokeWidth={1.65} aria-hidden="true" />
            </Link>
          </div>
        </MotionReveal>
      </section>

      {/* 4. How EzeeTik Works */}
      <section className="wrap sec" aria-labelledby="how-heading">
        <div className="sec-head center">
          <h2 id="how-heading" className="sec-title">How EzeeTik works in three simple steps</h2>
          <p className="sec-sub">
            Go from idea to actionable feedback in minutes—no bloated menus or steep learning curve.
          </p>
        </div>
        <div className="steps">
          <div className="card step">
            <h3>Create your survey</h3>
            <p className="muted">
              Start from scratch or pick a ready-made template. Write your questions, choose a
              visual theme, and set an optional response deadline.
            </p>
          </div>
          <div className="card step">
            <h3>Share your link or QR code</h3>
            <p className="muted">
              Publish to generate a clean URL, QR code, and social share card. Respondents answer one
              question at a time on any device without signing in.
            </p>
          </div>
          <div className="card step">
            <h3>Review live analytics</h3>
            <p className="muted">
              Watch responses arrive in real time, inspect option breakdowns and star ratings, and
              download a clean summary CSV for reporting.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Popular Survey Templates */}
      <section className="wrap sec" aria-labelledby="templates-heading">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "1.8rem",
          }}
        >
          <div>
            <h2 id="templates-heading" className="sec-title" style={{ marginBottom: ".3rem" }}>
              Popular survey templates
            </h2>
            <p className="sec-sub">
              Preview proven question sets for teams, educators, marketers, and product builders.
            </p>
          </div>
          <Link className="btn btn-g" href="/survey-templates">
            View all templates <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="info-grid-3">
          {POPULAR_TEMPLATES.map((tpl) => (
            <Link key={tpl.slug} href={`/survey-templates/${tpl.slug}`} className="card info-card">
              <span className="chip cat">{tpl.tag}</span>
              <h3>{tpl.title}</h3>
              <p className="muted small">{tpl.desc}</p>
              <span className="info-link">
                Preview template <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Use Cases */}
      <section className="wrap sec" aria-labelledby="use-cases-heading">
        <div className="sec-head center">
          <h2 id="use-cases-heading" className="sec-title">Built for real-world feedback workflows</h2>
          <p className="sec-sub">
            Switch between Social mode for engaging community polls and Professional mode for
            structured research.
          </p>
        </div>

        <div className="info-grid-2">
          <div className="card info-card">
            <div className="info-ic"><MessageSquareHeart size={22} aria-hidden="true" /></div>
            <h3>Customer Experience &amp; Support Teams</h3>
            <p className="muted">
              Send brief post-purchase or post-ticket surveys to track customer satisfaction (CSAT)
              and Net Promoter Score without overwhelming busy buyers.
            </p>
            <Link href="/survey-templates/customer-feedback-survey" className="info-link">
              Use customer feedback template <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="card info-card">
            <div className="info-ic"><Users size={22} aria-hidden="true" /></div>
            <h3>HR &amp; People Operations</h3>
            <p className="muted">
              Run anonymous employee satisfaction check-ins and onboarding pulse surveys to surface
              bottlenecks early and measure team sentiment honestly.
            </p>
            <Link href="/survey-templates/employee-satisfaction-survey" className="info-link">
              Use employee satisfaction template <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="card info-card">
            <div className="info-ic"><GraduationCap size={22} aria-hidden="true" /></div>
            <h3>Educators, Trainers &amp; Students</h3>
            <p className="muted">
              Collect anonymous course evaluations, lecture comprehension checks, and workshop
              feedback in seconds using a mobile QR code in class.
            </p>
            <Link href="/survey-templates/student-feedback-survey" className="info-link">
              Use student feedback template <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="card info-card">
            <div className="info-ic"><Briefcase size={22} aria-hidden="true" /></div>
            <h3>Product Managers &amp; Researchers</h3>
            <p className="muted">
              Test product concepts, evaluate website usability, and run quick market research
              questionnaires with deadline controls and CSV exports.
            </p>
            <Link href="/survey-templates/market-research-survey" className="info-link">
              Use market research template <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Trending Public Surveys */}
      <section className="wrap sec" aria-labelledby="trending-heading">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "1.8rem",
          }}
        >
          <div>
            <h2 id="trending-heading" className="sec-title" style={{ marginBottom: ".3rem" }}>
              Trending surveys on EzeeTik
            </h2>
            <p className="sec-sub">
              See live community questionnaires ranked by responses, shares, and recent activity.
            </p>
          </div>
          <Link className="btn btn-g" href="/discover">
            Discover Survey Examples <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {trending.length > 0 ? (
          <div className="survey-grid">
            {trending.map((s) => (
              <SurveyCard key={s.id} s={s} responseCount={getCount(s.id)} />
            ))}
          </div>
        ) : (
          <div className="card card-p" style={{ textAlign: "center", padding: "2.2rem 1.5rem" }}>
            <h3 style={{ marginBottom: ".4rem" }}>Explore community surveys or publish your own</h3>
            <p className="muted" style={{ maxWidth: "34rem", margin: "0 auto 1.2rem" }}>
              Browse public polls and quizzes in our discovery directory, or start with a structured
              survey template.
            </p>
            <div style={{ display: "flex", gap: ".7rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link className="btn btn-p" href="/create">Start Creating a Survey</Link>
              <Link className="btn btn-g" href="/discover">Explore Surveys</Link>
            </div>
          </div>
        )}
      </section>

      {/* 8. Educational Resources */}
      <section className="wrap sec" aria-labelledby="guides-heading">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "1.8rem",
          }}
        >
          <div>
            <h2 id="guides-heading" className="sec-title" style={{ marginBottom: ".3rem" }}>
              Survey design guides &amp; question libraries
            </h2>
            <p className="sec-sub">
              Practical playbooks to help you write unbiased questions and get higher completion rates.
            </p>
          </div>
          <Link className="btn btn-g" href="/blog">
            <BookOpen size={16} aria-hidden="true" /> Read all articles
          </Link>
        </div>

        <div className="info-grid-3">
          <Link href="/blog/survey-guides/how-to-create-an-online-survey-for-free" className="card info-card">
            <span className="chip">Survey Guides</span>
            <h3>How to Create an Online Survey for Free</h3>
            <p className="muted small">
              A step-by-step walkthrough from defining your survey goal to choosing question types
              and sharing your link.
            </p>
            <span className="info-link">Read guide <ArrowRight size={15} aria-hidden="true" /></span>
          </Link>

          <Link href="/blog/employee-surveys/employee-satisfaction-survey-questions" className="card info-card">
            <span className="chip">Employee Surveys</span>
            <h3>50 Employee Satisfaction Survey Questions</h3>
            <p className="muted small">
              Categorized questions covering leadership, workload, growth, compensation, and remote
              collaboration.
            </p>
            <span className="info-link">Read guide <ArrowRight size={15} aria-hidden="true" /></span>
          </Link>

          <Link href="/blog/customer-feedback/customer-feedback-survey-questions" className="card info-card">
            <span className="chip">Customer Feedback</span>
            <h3>30 Customer Feedback Survey Questions</h3>
            <p className="muted small">
              Ready-to-use CSAT, NPS, onboarding, and support questions that deliver clear product
              insights.
            </p>
            <span className="info-link">Read guide <ArrowRight size={15} aria-hidden="true" /></span>
          </Link>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="wrap sec" aria-labelledby="faq-heading">
        <div className="sec-head center">
          <h2 id="faq-heading" className="sec-title">Frequently asked questions</h2>
          <p className="sec-sub">
            Clear answers about creating, sharing, and analyzing surveys with EzeeTik.
          </p>
        </div>

        <div className="faq-list">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="card faq-item">
              <summary>
                <span>{faq.question}</span>
                <HelpCircle size={18} aria-hidden="true" className="faq-ic" />
              </summary>
              <p className="muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 10. Final Call-to-Action */}
      <section className="wrap sec">
        <div className="cta">
          <h2>Ready to launch your next online survey?</h2>
          <p>
            Build a questionnaire in minutes, share it anywhere, and watch real-time responses
            arrive—free to start.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="btn btn-p btn-lg" href="/create">
              Create Your Free Survey <ArrowRight size={16} strokeWidth={1.65} aria-hidden="true" />
            </Link>
            <Link className="btn btn-g btn-lg" href="/survey-templates">
              <LayoutTemplate size={16} strokeWidth={1.65} aria-hidden="true" /> Browse Templates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
