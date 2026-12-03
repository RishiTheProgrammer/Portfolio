export default function manifest() {
  return {
    name: "Rishi | Creative Developer",
    short_name: "Rishi",
    description:
      "Explore Rishi's portfolio, projects, technical skills, and journey as a creative developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#1D1616",
    theme_color: "#1D1616",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}