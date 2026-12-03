export const navigationContent = {
  brand: {
    name: "Arkadia",
    mark: "*",
    href: "/",
    ariaLabel: "Arkadia — Kembali ke beranda",
  },
  links: [
    { label: "Tentang", href: "/#tentang" },
    { label: "Layanan", href: "/#layanan" },
    { label: "Gaya Rumah", href: "/#gaya-rumah" },
    { label: "Proyek", href: "/#proyek" },
    { label: "Kontak", href: "/#kontak" },
  ],
  cta: {
    label: "Mulai Proyek",
    href: "/#kontak",
  },
  aria: {
    primaryNav: "Navigasi utama",
    mobileNav: "Navigasi mobile",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
  },
} as const;
