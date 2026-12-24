import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shreyasmahangade.dev"),
  title: {
    default: `${portfolioData.personal.fullName} — ${portfolioData.personal.professionalTitle}`,
    template: `%s | ${portfolioData.personal.fullName}`,
  },
  description:
    "Portfolio of Shreyas Mahangade, Fresher Data Analyst skilled in SQL, Python, Power BI, Excel, Tableau, EDA, KPI analysis, and data modeling.",
  openGraph: {
    title: `${portfolioData.personal.fullName} — ${portfolioData.personal.professionalTitle}`,
    description:
      "Data Analyst & AI/ML Engineer portfolio featuring internships, end-to-end analytics and machine learning projects, technical skills, and resume.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-accent-soft selection:text-accent">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: portfolioData.personal.fullName,
              url: "https://shreyasmahangade.dev",
              email: `mailto:${portfolioData.personal.email}`,
              sameAs: [portfolioData.personal.linkedinUrl, portfolioData.personal.githubUrl],
              jobTitle: "Fresher Data Analyst",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pune",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
