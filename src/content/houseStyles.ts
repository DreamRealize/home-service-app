export type HouseStyleItem = {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly badge?: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
};

export const houseStylesContent = {
  id: "gaya-rumah",
  eyebrow: "Gaya Rumah",
  heading: {
    line1: "Pilih karakter",
    line2: "rumah Anda.",
    full: "Pilih karakter rumah Anda.",
  },
  description:
    "Enam gaya populer yang bisa disesuaikan dengan lahan, iklim tropis, dan anggaran Anda.",
  accordionLabel: "Pilihan gaya arsitektur rumah Arkadia",
  items: [
    {
      id: "minimalis",
      index: "01",
      title: "Minimalis",
      badge: "Terpopuler",
      description: "Garis bersih, ruang lapang, palet netral.",
      ctaLabel: "Lihat desain Minimalis",
      href: "/#kontak",
      image: {
        src: "/images/style-minimalis.png",
        alt: "Fasad rumah bergaya Minimalis Arkadia dengan garis tegas, dinding putih hangat, dan bukaan kaca lebar",
      },
    },
    {
      id: "industrial",
      index: "02",
      title: "Industrial",
      description: "Beton ekspos, aksen baja hitam, dan pencahayaan dramatis.",
      ctaLabel: "Lihat desain Industrial",
      href: "/#kontak",
      image: {
        src: "/images/style-industrial.png",
        alt: "Fasad rumah bergaya Industrial Arkadia memadukan beton ekspos, rangka baja hitam, dan kaca tinggi",
      },
    },
    {
      id: "tropis-modern",
      index: "03",
      title: "Tropis Modern",
      description: "Bukaan lebar, sirkulasi silang, dan material alami hangat.",
      ctaLabel: "Lihat desain Tropis Modern",
      href: "/#kontak",
      image: {
        src: "/images/style-tropis-modern.png",
        alt: "Hunian bergaya Tropis Modern Arkadia dengan atap lebar, kisi kayu, dan taman hijau rindang",
      },
    },
    {
      id: "skandinavia",
      index: "04",
      title: "Skandinavia",
      description: "Cahaya alami melimpah, kayu terang, fungsional dan tenang.",
      ctaLabel: "Lihat desain Skandinavia",
      href: "/#kontak",
      image: {
        src: "/images/style-skandinavia.png",
        alt: "Rumah bergaya Skandinavia Arkadia dengan atap pelana bersih, elemen kayu terang, dan ruang terang",
      },
    },
    {
      id: "japandi",
      index: "05",
      title: "Japandi",
      description: "Ketenangan wabi-sabi berpadu kehangatan ruang Nordik.",
      ctaLabel: "Lihat desain Japandi",
      href: "/#kontak",
      image: {
        src: "/images/style-japandi.png",
        alt: "Hunian bergaya Japandi Arkadia dengan kisi kayu vertikal, taman batu minimalis, dan nuansa teduh",
      },
    },
    {
      id: "klasik-modern",
      index: "06",
      title: "Klasik Modern",
      description: "Proporsi simetris, profil elegan, dan berwibawa sepanjang masa.",
      ctaLabel: "Lihat desain Klasik Modern",
      href: "/#kontak",
      image: {
        src: "/images/style-klasik-modern.png",
        alt: "Fasad rumah bergaya Klasik Modern Arkadia dengan komposisi simetris, kolom proporsional, dan jendela tinggi",
      },
    },
  ] satisfies readonly HouseStyleItem[],
} as const;
