import Link from "next/link";
import { Logo } from "./Ui";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link className="logo" href="/" style={{ marginBottom: ".7rem" }} aria-label="EzeeTik Home">
              <span className="brand-logo"><Logo /></span>
            </Link>
            <p style={{ maxWidth: "21rem" }}>
              Create free online surveys, collect meaningful feedback, share with links or QR codes,
              and review live results.
            </p>
          </div>
          <div>
            <h5>Product</h5>
            <Link href="/create">Create survey</Link>
            <Link href="/features">Features</Link>
            <Link href="/survey-templates">Survey templates</Link>
            <Link href="/discover">Explore surveys</Link>
            <Link href="/dashboard">My surveys</Link>
          </div>
          <div>
            <h5>Resources</h5>
            <Link href="/blog">Survey blog</Link>
            <Link href="/blog/survey-design">Survey design</Link>
            <Link href="/blog/customer-feedback">Customer feedback</Link>
            <Link href="/blog/employee-surveys">Employee surveys</Link>
            <Link href="/blog/student-surveys">Student surveys</Link>
          </div>
          <div>
            <h5>Company &amp; Legal</h5>
            <Link href="/about">About EzeeTik</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/community-guidelines">Community guidelines</Link>
          </div>
        </div>
        <div className="foot-bot">
          <span>© {new Date().getFullYear()} EzeeTik</span>
          <span className="tiny">Online Survey Maker &amp; Feedback Platform</span>
        </div>
      </div>
    </footer>
  );
}
