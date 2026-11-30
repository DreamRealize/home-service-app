export const navigationContent = {
  brand: {
    name: "Arkadia",
    mark: "*",
    href: "/",
    ariaLabel: "Arkadia — Kembali ke beranda",
  },
  links: [
    { label: "Layanan", href: "/#layanan" },
    { label: "Proyek", href: "/#proyek" },
    { label: "Proses", href: "/#proses" },
    { label: "Tentang", href: "/#tentang" },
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
