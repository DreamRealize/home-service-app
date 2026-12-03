export type AboutPrinciple = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
};

export const aboutContent = {
  id: "tentang",
  heading: {
    lead: "Arsitektur yang tenang,",
    accent: "dibangun oleh satu tim.",
    full: "Arsitektur yang tenang, dibangun oleh satu tim.",
  },
  body: "Sejak 2010, Arkadia menyatukan studio perancangan dan pelaksana konstruksi di bawah satu atap. Keputusan gambar kerja langsung diterjemahkan ke lapangan tanpa kehilangan detail, jadwal, maupun kendali biaya.",
  principlesLabel: "Prinsip kerja Arkadia",
  principles: [
    {
      id: "satu-alur",
      title: "Satu Alur Desain & Bangun",
      description:
        "Arsitek, desainer interior, dan insinyur sipil bekerja bersama sejak studi tapak pertama.",
    },
    {
      id: "material-iklim",
      title: "Material Jujur Iklim Tropis",
      description:
        "Kayu jati, batu alam, dan bukaan silang yang ringan dirawat serta menua alami.",
    },
    {
      id: "rab-terbuka",
      title: "RAB Terbuka & Laporan Pekanan",
      description:
        "Rincian volume pekerjaan dikunci sebelum pondasi digali, disertai laporan progres tiap pekan.",
    },
  ] satisfies readonly AboutPrinciple[],
  cta: {
    label: "Jadwalkan diskusi studio",
    href: "/#kontak",
  },
  secondaryLink: {
    label: "Lihat layanan kami",
    href: "/#layanan",
  },
  media: {
    primary: {
      src: "/images/about-interior.png",
      alt: "Ruang tamu minimalis hangat rancangan Arkadia dengan bukaan jendela besar dan material kayu alami",
    },
    detail: {
      src: "/images/about-sketch.png",
      alt: "Arsitek Arkadia menggambar sketsa denah rumah secara detail di atas meja kayu ek",
    },
  },
} as const;
