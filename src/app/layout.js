import { Outfit, Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "remixicon/fonts/remixicon.css";
import BootstrapClient from "@/components/BootstrapClient";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";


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
  metadataBase: new URL("https://your-domain.com"),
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
        url: "./images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rishi | Creative Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishi | Creative Developer",
    description:
      "Explore Rishi's portfolio, projects, technical skills, and journey as a creative developer.",
    images: ["./images/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#1D1616",
  colorScheme: "dark",
};

export const NAV_LINKS = [
  { href: "#hero",    label: "Home"     },
  { href: "#about",   label: "About"    },
  { href: "#work",    label: "Work"     },
  { href: "#contact", label: "Contact"  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <Navbar links={NAV_LINKS} />
        <SmoothScroll>{children}</SmoothScroll>
        <BootstrapClient />
      </body>
    </html>
  );
}
