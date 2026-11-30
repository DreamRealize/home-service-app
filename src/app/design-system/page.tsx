import type { Metadata } from "next";

import { DesignSystemShowcase } from "@/features/design-system/DesignSystemShowcase";

export const metadata: Metadata = {
  title: "Design System — Arkadia",
  description: "Token warna, tipografi, spacing, radius, dan komponen UI Arkadia.",
};

export default function DesignSystemRoute() {
  return <DesignSystemShowcase />;
}
