import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("merender brand, link navigasi utama, dan tombol CTA", () => {
    render(<Navbar />);

    expect(
      screen.getByRole("link", { name: "Arkadia — Kembali ke beranda" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Layanan" })).toHaveAttribute(
      "href",
      "/#layanan",
    );
    expect(screen.getByRole("link", { name: "Mulai Proyek" })).toHaveAttribute(
      "href",
      "/#kontak",
    );
  });

  it("membuka dan menutup menu navigasi mobile lewat tombol dan Escape", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const openButton = screen.getByRole("button", {
      name: "Buka menu navigasi",
    });
    expect(openButton).toHaveAttribute("aria-expanded", "false");

    await user.click(openButton);
    expect(
      screen.getByRole("navigation", { name: "Navigasi mobile" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("navigation", { name: "Navigasi mobile" }),
    ).not.toBeInTheDocument();
  });
});
