import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://ayushshukla-portfolio.example.com"),
  title: {
    default: "Ayush Shukla — Software Development Engineer",
    template: "%s | Ayush Shukla",
  },
  description:
    "Portfolio of Ayush Shukla, a Software Development Engineer building full-stack web applications and Python/ML systems.",
  keywords: [
    "Ayush Shukla",
    "Software Development Engineer",
    "SDE Portfolio",
    "Full Stack Developer",
    "Next.js",
    "React",
    "MERN Stack",
    "Python",
    "Machine Learning",
  ],
  authors: [{ name: "Ayush Shukla", url: "https://github.com/ayushshukladev" }],
  creator: "Ayush Shukla",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Ayush Shukla — Software Development Engineer",
    description:
      "Full-stack web engineering, REST APIs, databases, and Python machine learning systems.",
    siteName: "Ayush Shukla Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Shukla — Software Development Engineer",
    description:
      "Full-stack web engineering, REST APIs, databases, and Python machine learning systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#04060d",
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ayush-portfolio-theme');
    var theme = (saved === 'cream' || saved === 'dark') ? saved : 'cream';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'cream');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="cream"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--bg-surface-solid)] focus:text-[var(--text-primary)] focus:border focus:border-[var(--border-strong)] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
