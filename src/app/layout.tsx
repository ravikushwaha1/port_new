import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { portfolioConfig } from "@/config/portfolio";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-code-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.siteUrl),
  title: portfolioConfig.seoTitle,
  description: portfolioConfig.seoDescription,
  keywords: [
    "Ravi Kushwaha",
    "Software Engineer",
    "Full-Stack Developer",
    "Java",
    "Spring Boot",
    "React.js",
    "Next.js",
    "Node.js",
    "Python",
    "YOLOv8",
    "Sri Eshwar College of Engineering",
    "Coimbatore",
  ],
  authors: [{ name: portfolioConfig.name, url: portfolioConfig.siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioConfig.siteUrl,
    siteName: portfolioConfig.name,
    title: portfolioConfig.seoTitle,
    description: portfolioConfig.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seoTitle,
    description: portfolioConfig.seoDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('color-scheme');
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (stored === 'light' || stored === 'dark') {
      if (meta) meta.setAttribute('content', stored);
      document.documentElement.dataset.theme = stored;
    } else {
      if (meta) meta.setAttribute('content', 'light dark');
      var sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.dataset.theme = sysDark ? 'dark' : 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
