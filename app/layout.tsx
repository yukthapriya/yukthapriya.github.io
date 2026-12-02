import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

const title = "Yuktha Priya Masupalli — Software Engineer · AI/ML Engineer · Researcher";
const description =
  "Software engineer and researcher building intelligent, reliable systems across multimodal AI, machine learning systems, computer vision, generative AI and distributed infrastructure.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Yuktha Priya Masupalli" }],
  keywords: ["Yuktha Priya Masupalli", "AI engineer", "machine learning", "multimodal AI", "computer vision", "trustworthy AI", "research"],
  openGraph: { title, description, type: "website", siteName: "Yuktha Priya Masupalli" },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0908",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yuktha Priya Masupalli",
    jobTitle: "Software Engineer",
    email: "mailto:yukthapriyamasupalli@gmail.com",
    sameAs: [
      "https://github.com/yukthapriya",
      "https://www.linkedin.com/in/yukthapriya/",
      "https://scholar.google.com/citations?user=UkX-bOYAAAAJ",
      "https://www.researchgate.net/profile/Yuktha-Priya-Masupalli",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Texas A&M University–San Antonio" },
      { "@type": "CollegeOrUniversity", name: "Jawaharlal Nehru Technological University Anantapur" },
    ],
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
