export const designSystemContent = {
  eyebrow: "DESIGN SYSTEM — ARKADIA",
  title: "Warm modernism, built with precision.",
  sections: {
    color: "COLOR",
    typography: "TYPOGRAPHY — INSTRUMENT SERIF + MANROPE",
    spacing: "SPACING (4PT SCALE) & RADIUS",
    components: "COMPONENTS",
  },
  colors: [
    {
      name: "Ink",
      hex: "#0F1915",
      surfaceClass: "bg-ink",
      textClass: "text-paper",
    },
    {
      name: "Forest",
      hex: "#1E3A2F",
      surfaceClass: "bg-forest",
      textClass: "text-paper",
    },
    {
      name: "Moss",
      hex: "#5E7A67",
      surfaceClass: "bg-moss",
      textClass: "text-paper",
    },
    {
      name: "Sand",
      hex: "#EFE8DA",
      surfaceClass: "bg-sand",
      textClass: "text-ink",
    },
    {
      name: "Paper",
      hex: "#FAF8F3",
      surfaceClass: "bg-paper",
      textClass: "text-ink",
    },
    {
      name: "Clay (Accent/CTA)",
      hex: "#C9622F",
      surfaceClass: "bg-clay",
      textClass: "text-paper",
    },
    {
      name: "Stone",
      hex: "#7C8279",
      surfaceClass: "bg-stone",
      textClass: "text-paper",
    },
    {
      name: "Line",
      hex: "#D9D1C0",
      surfaceClass: "bg-line",
      textClass: "text-ink",
    },
  ],
  typography: [
    {
      label: "Display / 120",
      sample: "Rumah yang lahir dari visi.",
      className: "type-display",
    },
    {
      label: "H1 / 72",
      sample: "Arsitektur yang bernapas",
      className: "type-h1",
    },
    {
      label: "H2 / 48",
      sample: "Layanan desain & bangun",
      className: "type-h2",
    },
    {
      label: "H3 / 28 Manrope 600",
      sample: "Desain Arsitektur",
      className: "type-h3",
    },
    {
      label: "Body L / 18",
      sample: "Kami merancang dan membangun hunian modern yang tahan waktu.",
      className: "type-body-lg",
    },
    {
      label: "Body / 16 · Caption 13 · Eyebrow 12 caps",
      sample: "Konsultasi gratis — respon dalam 24 jam.",
      className: "type-body",
    },
  ],
  spacingScale: [
    { label: "4", sizeClass: "size-1" },
    { label: "8", sizeClass: "size-2" },
    { label: "12", sizeClass: "size-3" },
    { label: "16", sizeClass: "size-4" },
    { label: "24", sizeClass: "size-6" },
    { label: "32", sizeClass: "size-8" },
    { label: "48", sizeClass: "size-12" },
    { label: "64", sizeClass: "size-16" },
    { label: "96", sizeClass: "size-24" },
  ],
  radiusScale: [
    { label: "sm 8", radiusClass: "rounded-sm" },
    { label: "md 20", radiusClass: "rounded-md" },
    { label: "lg 32", radiusClass: "rounded-lg" },
    { label: "pill", radiusClass: "rounded-pill" },
  ],
  gridNote:
    "Grid: 12 col · 1440 container · 80 margin · 24 gutter. Section padding 128 vertical.",
  components: {
    primaryButton: "Konsultasi Gratis",
    ghostButton: "Lihat Proyek",
    tag: "Residensial",
  },
} as const;
