export type ServiceTone = "paper" | "sand" | "muted" | "forest";

export type ServiceItem = {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly deliverable: string;
  readonly href: string;
  readonly tone: ServiceTone;
  readonly sketch: {
    readonly src: string;
    readonly alt: string;
    readonly caption: string;
  };
};

export const servicesContent = {
  id: "layanan",
  eyebrow: "Layanan Kami",
  heading: {
    lead: "Satu studio untuk setiap fase",
    accent: "hunian impian Anda.",
    full: "Satu studio untuk setiap fase hunian impian Anda.",
  },
  description:
    "Arahkan kursor pada setiap layanan untuk melihat sketsa kerja arsitektural kami. Setiap tahap terintegrasi dalam satu tim yang menjaga detail dan anggaran tetap terkendali.",
  listLabel: "Daftar layanan Arkadia",
  cursorLabel: "Lihat",
  cta: {
    label: "Diskusikan kebutuhan proyek",
    href: "/#kontak",
  },
  items: [
    {
      id: "desain-arsitektur",
      index: "01",
      title: "Desain Arsitektur",
      category: "Konsep & Denah",
      summary:
        "Perancangan hunian tropis modern dari studi tapak, gubahan massa, pencahayaan alami, hingga gambar kerja lengkap siap bangun.",
      deliverable: "Konsep 3D · DED · PBG",
      href: "/#kontak",
      tone: "paper",
      sketch: {
        src: "/images/service-architecture-sketch.svg",
        alt: "Sketsa elevasi arsitektur vila tropis modern Arkadia lengkap dengan garis dimensi dan proyeksi atap",
        caption: "Elevasi & Studi Massa",
      },
    },
    {
      id: "konstruksi-bangun",
      index: "02",
      title: "Konstruksi & Bangun",
      category: "Struktur & Eksekusi",
      summary:
        "Pelaksanaan pembangunan menyeluruh dengan pengawasan insinyur sipil, kontrol mutu material presisi, dan laporan progres mingguan.",
      deliverable: "RAB Terbuka · Garansi Struktur",
      href: "/#kontak",
      tone: "sand",
      sketch: {
        src: "/images/service-construction-sketch.svg",
        alt: "Sketsa potongan struktur bangunan Arkadia memperlihatkan pondasi tapak, balok beton bertulang, dan tangga kantilever",
        caption: "Potongan Struktur A–A",
      },
    },
    {
      id: "desain-interior",
      index: "03",
      title: "Desain Interior",
      category: "Ruang & Material",
      summary:
        "Penataan ruang dalam, kurasi kayu alami dan batu lokal, tata cahaya hangat, serta furnitur kustom yang menyatu dengan arsitektur.",
      deliverable: "Material Board · Furnitur Kustom",
      href: "/#kontak",
      tone: "muted",
      sketch: {
        src: "/images/service-interior-sketch.svg",
        alt: "Sketsa perspektif interior ruang keluarga Arkadia dengan bukaan melengkung, kredenza kayu jati, dan pencahayaan hangat",
        caption: "Perspektif Ruang & Material",
      },
    },
    {
      id: "renovasi-adaptif",
      index: "04",
      title: "Renovasi & Revitalisasi",
      category: "Transformasi Hunian",
      summary:
        "Menghidupkan kembali rumah eksisting melalui tata ulang sirkulasi, perluasan paviliun, dan pembaruan fasad tanpa kehilangan karakternya.",
      deliverable: "Audit Struktur · Desain Ekstensi",
      href: "/#kontak",
      tone: "paper",
      sketch: {
        src: "/images/service-renovation-sketch.svg",
        alt: "Sketsa studi renovasi adaptif Arkadia memadukan struktur eksisting dengan ekstensi paviliun kaca dan skylight baru",
        caption: "Studi Ekstensi & Skylight",
      },
    },
  ] satisfies readonly ServiceItem[],
} as const;
