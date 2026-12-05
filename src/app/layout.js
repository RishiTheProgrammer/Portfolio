import { Outfit, Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "remixicon/fonts/remixicon.css";
import BootstrapClient from "@/components/BootstrapClient";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import NAV_LINKS from "@/constants/nav-link";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL("https://rishiprogrammer.vercel.app"),
  title: {
    default: "Rishi | Creative Developer",
    template: "%s | Rishi",
  },
  description:
    "Explore Rishi's portfolio, projects, technical skills, and journey as a creative developer.",
  applicationName: "Rishi Portfolio",
  authors: [{ name: "Rishi" }],
  creator: "Rishi",
  publisher: "Rishi",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Rishi | Creative Developer",
    description:
      "Explore Rishi's portfolio, projects, technical skills, and journey as a creative developer.",
    url: "/",
    siteName: "Rishi Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 675,
        alt: "Rishi | Creative Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishi | Creative Developer",
    description:
      "Explore Rishi's portfolio, projects, technical skills, and journey as a creative developer.",
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#1D1616",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://rishiprogrammer.vercel.app/#person",
      name: "Rishi Sajnani",
      url: "https://rishiprogrammer.vercel.app/",
      jobTitle: "Creative Developer",
      description:
        "Creative developer building responsive websites and thoughtful web experiences.",
      knowsAbout: [
        "JavaScript",
        "React",
        "Next.js",
        "GSAP",
        "Bootstrap",
        "Frontend Development",
      ],
      sameAs: [
        "https://github.com/RishiTheProgrammer",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://rishiprogrammer.vercel.app/#website",
      url: "https://rishiprogrammer.vercel.app/",
      name: "Rishi Portfolio",
      description:
        "Explore Rishi's portfolio, projects, technical skills, and journey as a creative developer.",
      inLanguage: "en",
      publisher: {
        "@id": "https://rishiprogrammer.vercel.app/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://rishiprogrammer.vercel.app/#profilepage",
      "url": "https://rishiprogrammer.vercel.app/",
      "name": "Rishi Sajnani | Creative Developer",
      "isPartOf": {
        "@id": "https://rishiprogrammer.vercel.app/#website"
      },
      "mainEntity": {
        "@id": "https://rishiprogrammer.vercel.app/#person"
      }
    }
  ],
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar links={NAV_LINKS} />
        <SmoothScroll>{children}</SmoothScroll>
        <BootstrapClient />
      </body>
    </html>
  );
}
