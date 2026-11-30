export type AboutPrinciple = {
  readonly index: string;
  readonly title: string;
  readonly description: string;
};

export const aboutContent = {
  id: "tentang",
  eyebrow: "Tentang Kami",
  heading: {
    lead: "Jika Anda bisa membayangkannya,",
    accent: "kami bisa membangunnya.",
    full: "Jika Anda bisa membayangkannya, kami bisa membangunnya.",
  },
  body: "Arkadia adalah studio arsitektur dan konstruksi terintegrasi yang lahir dari satu keyakinan sederhana: rumah yang hebat dimulai dari mendengar dengan sungguh-sungguh. Dari sketsa pertama hingga serah terima kunci, satu tim terpadu menjaga visi Anda tetap utuh.",
  badge: {
    eyebrow: "Est. 2009",
    label: "Studio Desain & Bangun",
  },
  principlesLabel: "Prinsip kerja Arkadia",
  principles: [
    {
      index: "01",
      title: "Satu Tim Terpadu",
      description:
        "Arsitek, desainer interior, dan insinyur sipil bekerja dalam satu alur tanpa sekat.",
    },
    {
      index: "02",
      title: "Material Alami & Presisi",
      description:
        "Kayu tropis, batu alam, dan pencahayaan terukur yang menua dengan indah.",
    },
    {
      index: "03",
      title: "Transparansi Penuh",
      description:
        "RAB terbuka, linimasa jelas, dan laporan progres terstruktur setiap pekan.",
    },
  ] satisfies readonly AboutPrinciple[],
  cta: {
    label: "Kenali tim kami",
    href: "/#kontak",
  },
  secondaryLink: {
    label: "Lihat proses kerja",
    href: "/#proses",
  },
  media: {
    primary: {
      src: "/images/about-interior.png",
      alt: "Ruang tamu minimalis hangat rancangan Arkadia dengan bukaan jendela besar dan material kayu alami",
    },
    detail: {
      src: "/images/about-sketch.png",
      alt: "Arsitek Arkadia menggambar sketsa denah rumah secara detail di atas meja kayu ek",
      caption: "Sketsa & Presisi",
    },
  },
} as const;
