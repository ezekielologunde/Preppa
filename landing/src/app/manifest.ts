import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Preppa",
    short_name: "Preppa",
    description: "Home-cooked meals from cooks in your neighborhood.",
    start_url: "/",
    display: "browser",
    background_color: "#FFF6F0",
    theme_color: "#FF5A24",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
