import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ShotcutCrew",
    short_name: "ShotcutCrew",
    description:
      "Book verified photographers, videographers, editors, studios, equipment providers, and production crews.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fffcf8",
    theme_color: "#fffcf8",
    categories: ["business", "productivity", "photo", "video"],
    icons: [
      {
        src: "/icon.png",
        sizes: "300x300",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.jpg",
        sizes: "1024x1024",
        type: "image/jpeg",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Book a Crew",
        short_name: "Book",
        description: "Start a creative production booking.",
        url: "/book",
        icons: [{ src: "/icon.png", sizes: "300x300", type: "image/png" }],
      },
      {
        name: "Find Creators",
        short_name: "Search",
        description: "Search verified creators and studios.",
        url: "/search",
        icons: [{ src: "/icon.png", sizes: "300x300", type: "image/png" }],
      },
      {
        name: "Dashboard",
        short_name: "Dashboard",
        description: "Open your ShotcutCrew dashboard.",
        url: "/dashboard",
        icons: [{ src: "/icon.png", sizes: "300x300", type: "image/png" }],
      },
    ],
  };
}
