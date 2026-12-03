export type StatItem = {
  readonly id: string;
  readonly value: number;
  readonly suffix?: string;
  readonly title: string;
  readonly description: string;
  readonly featured?: boolean;
};

export const statsContent = {
  id: "rekam-jejak",
  heading: "Lima belas tahun praktik di lapangan.",
  lead: "Tercatat sejak 2010 dari rumah tinggal, villa, dan ruang komersial di dua belas kota Indonesia.",
  items: [
    {
      id: "proyek-terbangun",
      value: 320,
      suffix: "+",
      title: "Proyek terbangun",
      description: "Rumah tinggal, villa, hingga ruang komersial di 12 kota.",
      featured: true,
    },
    {
      id: "praktik-studio",
      value: 15,
      suffix: "thn",
      title: "Praktik arsitektur",
      description: "Studio desain dan konstruksi terpadu sejak 2010.",
    },
    {
      id: "tim-in-house",
      value: 48,
      title: "Tim in-house",
      description: "Arsitek berlisensi IAI, insinyur sipil, dan pengawas lapangan.",
    },
    {
      id: "tepat-waktu",
      value: 98,
      suffix: "%",
      title: "Tepat jadwal & anggaran",
      description: "Kontrak terbuka disertai garansi struktur 10 tahun.",
    },
  ] satisfies readonly StatItem[],
} as const;
