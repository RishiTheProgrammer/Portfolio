import "./globals.css";

export const metadata = {
  title: {
    default: "Rishi | Creative Developer",
    template: "%s | Rishi",
  },

  description:
    "Welcome to my portfolio. Explore my projects, skills, and journey as a developer.",

  applicationName: "Rishi Portfolio",

  authors: [{ name: "Rishi" }],

  creator: "Rishi",
  publisher: "Rishi",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Rishi | Creative Developer",
    description: "Explore my projects, skills, and journey as a developer.",
    siteName: "Rishi Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rishi | Creative Developer",
    description: "Explore my projects, skills, and journey as a developer.",
  },
};

export const viewport = {
  themeColor: "#0c0c0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}