import "./globals.css";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Providers from "@/components/Providers";
import { SITE_NAME, SITE_URL, buildMetadata } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-bricolage",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata({
    title: "Free Online Survey Maker | Create & Share Surveys - EzeeTik",
    description:
      "Create free online surveys with EzeeTik. Build questionnaires, collect feedback, share surveys and explore useful templates for customers, students and employees.",
    path: "/",
  }),
  applicationName: SITE_NAME,
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export const viewport = { width: "device-width", initialScale: 1 };

/* Sets the saved theme or light default before first paint */
const themeScript = `try{var t=JSON.parse(localStorage.getItem('pulse_theme'))||'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
