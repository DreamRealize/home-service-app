import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  StyleAccordion,
  type StyleAccordionItem,
} from "./StyleAccordion";

const ITEMS: readonly StyleAccordionItem[] = [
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
      alt: "Rumah Minimalis",
    },
  },
  {
    id: "industrial",
    index: "02",
    title: "Industrial",
    description: "Beton ekspos dan baja hitam.",
    ctaLabel: "Lihat desain Industrial",
    href: "/#kontak",
    image: {
      src: "/images/style-industrial.png",
      alt: "Rumah Industrial",
    },
  },
];

describe("StyleAccordion", () => {
  it("membuka item pertama secara default lengkap dengan badge, deskripsi, dan tautan", () => {
    render(
      <StyleAccordion
        items={ITEMS}
        ariaLabel="Daftar gaya rumah"
      />,
    );

    expect(
      screen.getByRole("button", { name: "Tampilkan detail gaya Minimalis" }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("button", { name: "Tampilkan detail gaya Industrial" }),
    ).toHaveAttribute("aria-expanded", "false");

    expect(screen.getByText("Terpopuler")).toBeInTheDocument();
    expect(
      screen.getByText("Garis bersih, ruang lapang, palet netral."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Lihat desain Minimalis" }),
    ).toHaveAttribute("href", "/#kontak");
    expect(
      screen.queryByRole("link", { name: "Lihat desain Industrial" }),
    ).not.toBeInTheDocument();
  });

  it("berpindah panel aktif saat tombol gaya lain diklik", () => {
    render(
      <StyleAccordion
        items={ITEMS}
        ariaLabel="Daftar gaya rumah"
      />,
    );

    const industrialTrigger = screen.getByRole("button", {
      name: "Tampilkan detail gaya Industrial",
    });
    fireEvent.click(industrialTrigger);

    expect(industrialTrigger).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("button", { name: "Tampilkan detail gaya Minimalis" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByText("Beton ekspos dan baja hitam."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Lihat desain Industrial" }),
    ).toBeInTheDocument();
  });

  it("berpindah panel aktif saat mouse diarahkan (hover), namun tidak untuk touch pointer", () => {
    render(
      <StyleAccordion
        items={ITEMS}
        ariaLabel="Daftar gaya rumah"
      />,
    );

    const industrialCard = screen
      .getByRole("heading", { name: "Industrial" })
      .closest("article") as HTMLElement;

    fireEvent.pointerEnter(industrialCard, { pointerType: "touch" });
    expect(industrialCard).toHaveAttribute("data-active", "false");

    fireEvent.pointerEnter(industrialCard, { pointerType: "mouse" });
    expect(industrialCard).toHaveAttribute("data-active", "true");
  });
});
