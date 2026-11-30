import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { houseStylesContent } from "@/content/houseStyles";

import { HouseStylesSection } from "./HouseStylesSection";

describe("HouseStylesSection", () => {
  it("merender eyebrow, judul utama, deskripsi, dan keenam gaya rumah", () => {
    render(<HouseStylesSection />);

    expect(screen.getByText(houseStylesContent.eyebrow)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: houseStylesContent.heading.full }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(houseStylesContent.description),
    ).toBeInTheDocument();

    for (const item of houseStylesContent.items) {
      expect(screen.getByText(item.index)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: item.title }),
      ).toBeInTheDocument();
    }
  });

  it("menampilkan detail Minimalis secara default dan berpindah saat gaya lain dipilih", () => {
    render(<HouseStylesSection />);

    expect(screen.getByText("Terpopuler")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Lihat desain Minimalis" }),
    ).toHaveAttribute("href", "/#kontak");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Tampilkan detail gaya Tropis Modern",
      }),
    );

    expect(
      screen.getByRole("link", { name: "Lihat desain Tropis Modern" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(houseStylesContent.items[2].description),
    ).toBeInTheDocument();
  });
});
