import type { MetadataRoute } from "next";

import { Env } from "@/libs/Env";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: Env.NEXT_PUBLIC_APP_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
