import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Survey Results & Analytics | EzeeTik",
  description: "View private response analytics and export CSV summaries.",
  path: "/results",
  noindex: true,
});

export default function ResultsLayout({ children }) {
  return children;
}
