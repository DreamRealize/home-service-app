export type ProjectCornerStyle = "arch-tl" | "arch-bl" | "rounded";

export type ProjectItem = {
  readonly id: string;
  readonly title: string;
  readonly meta: string;
  readonly href: string;
  readonly cornerStyle: ProjectCornerStyle;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
};

export const projectsContent = {
  id: "proyek",
  heading: "Lima hunian yang telah kami serah-terimakan.",
  cta: {
    label: "Minta portofolio lengkap",
    href: "/#kontak",
  },
  featuredRow: [
    {
      id: "villa-senja",
      title: "Villa Senja",
      meta: "Bali · 480 m²",
      href: "/#kontak",
      cornerStyle: "arch-tl",
      image: {
        src: "/images/project-villa-senja.png",
        alt: "Fasad Villa Senja di Bali seluas 480 meter persegi dengan pencahayaan hangat senja dan ruang terbuka tropis",
      },
    },
    {
      id: "rumah-kayu-hijau",
      title: "Rumah Kayu Hijau",
      meta: "Bandung · 260 m²",
      href: "/#kontak",
      cornerStyle: "arch-bl",
      image: {
        src: "/images/project-rumah-kayu-hijau.png",
        alt: "Hunian Rumah Kayu Hijau di Bandung seluas 260 meter persegi yang memadukan kayu alami dan lanskap hijau",
      },
    },
  ] satisfies readonly ProjectItem[],
  secondaryRow: [
    {
      id: "residence-lumina",
      title: "Residence Lumina",
      meta: "Jakarta · 350 m²",
      href: "/#kontak",
      cornerStyle: "rounded",
      image: {
        src: "/images/project-residence-lumina.png",
        alt: "Eksterior Residence Lumina di Jakarta seluas 350 meter persegi dengan bukaan kaca lapang dan pencahayaan arsitektural",
      },
    },
    {
      id: "studio-atrium",
      title: "Studio Atrium",
      meta: "Surabaya · 180 m²",
      href: "/#kontak",
      cornerStyle: "rounded",
      image: {
        src: "/images/project-studio-atrium.png",
        alt: "Bangunan Studio Atrium di Surabaya seluas 180 meter persegi dengan atrium terang dan komposisi garis modern",
      },
    },
    {
      id: "kebun-raya-cluster",
      title: "Kebun Raya Cluster",
      meta: "Bogor · 24 unit",
      href: "/#kontak",
      cornerStyle: "rounded",
      image: {
        src: "/images/project-kebun-raya-cluster.png",
        alt: "Kawasan hunian Kebun Raya Cluster di Bogor berisi 24 unit rumah modern bernuansa asri dan rindang",
      },
    },
  ] satisfies readonly ProjectItem[],
} as const;
