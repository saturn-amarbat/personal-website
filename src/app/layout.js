import { IBM_Plex_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});
// Next requires variable weight to expose opsz. The hero uses only 400 italic.
const editorial = Newsreader({
  subsets: ["latin"],
  style: "italic",
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-editorial",
});

const title = `${profile.name} | ${profile.role}`;
const description = [profile.name, profile.role, profile.availability].join(" · ");
const siteUrl = "https://www.saturnmade.tech";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={[sans.variable, mono.variable, editorial.variable].join(" ")}>
      <body>{children}</body>
    </html>
  );
}
