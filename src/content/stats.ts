export type StatPillarIcon = "precision" | "integrated" | "warranty";

export type StatItem = {
  readonly index: string;
  readonly value: number;
  readonly suffix?: string;
  readonly title: string;
  readonly description: string;
  readonly featured?: boolean;
};

export type StatPillar = {
  readonly id: StatPillarIcon;
  readonly label: string;
};

export const statsContent = {
  id: "rekam-jejak",
  eyebrow: "REKAM JEJAK · 2010–2025",
  heading: "Angka yang lahir dari disiplin lapangan.",
  pillars: [
    { id: "precision", label: "Presisi Desain" },
    { id: "integrated", label: "Desain & Bangun" },
    { id: "warranty", label: "Garansi 10 Thn" },
  ] satisfies readonly StatPillar[],
  rating: {
    score: "4.9 / 5.0",
    caption: "dari 140+ pemilik rumah",
  },
  items: [
    {
      index: "01",
      value: 320,
      suffix: "+",
      title: "Proyek terbangun",
      description: "Rumah tinggal, villa, hingga ruang komersial di 12 kota.",
      featured: true,
    },
    {
      index: "02",
      value: 15,
      suffix: "thn",
      title: "Praktik arsitektur",
      description: "Studio desain & konstruksi terpadu sejak 2010.",
    },
    {
      index: "03",
      value: 48,
      title: "Tim in-house",
      description: "Arsitek berlisensi IAI, sipil, dan pengawas lapangan.",
    },
    {
      index: "04",
      value: 98,
      suffix: "%",
      title: "Tepat waktu & anggaran",
      description: "Kontrak transparan dengan garansi struktur 10 tahun.",
    },
  ] satisfies readonly StatItem[],
} as const;
