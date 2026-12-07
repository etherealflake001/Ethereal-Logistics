import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ethereal Logistics",
    short_name: "Ethereal",
    start_url: "/rider",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#d91e2a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
