import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Survey Builder | EzeeTik",
  description: "Edit and configure your survey questions and theme.",
  path: "/builder",
  noindex: true,
});

export default function BuilderLayout({ children }) {
  return children;
}
