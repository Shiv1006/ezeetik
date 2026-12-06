import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "My Surveys Dashboard | EzeeTik",
  description: "Manage your draft and published EzeeTik surveys.",
  path: "/dashboard",
  noindex: true,
});

export default function DashboardLayout({ children }) {
  return children;
}
