import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Create a Survey | EzeeTik",
  description: "Create and configure a new online survey on EzeeTik.",
  path: "/create",
  noindex: true,
});

export default function CreateLayout({ children }) {
  return children;
}
