import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { servicesContent } from "@/content/services";

import { ServicesSection } from "./ServicesSection";

describe("ServicesSection", () => {
  it("merender eyebrow, judul utama, deskripsi, dan seluruh item layanan", () => {
    render(<ServicesSection />);

    expect(screen.getByText(servicesContent.eyebrow)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: servicesContent.heading.full }),
    ).toBeInTheDocument();
    expect(screen.getByText(servicesContent.description)).toBeInTheDocument();

    const ctaLink = screen.getByRole("link", {
      name: servicesContent.cta.label,
    });
    expect(ctaLink).toHaveAttribute("href", servicesContent.cta.href);

    for (const item of servicesContent.items) {
      expect(screen.getByText(item.index)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: item.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(item.category)).toBeInTheDocument();
      expect(screen.getByText(item.summary)).toBeInTheDocument();
    }
  });

  it("mengaktifkan modal pratinjau sketsa dan memperbarui indeks saat baris layanan di-hover", () => {
    render(<ServicesSection />);

    const modal = screen.getByTestId("service-hover-modal");
    expect(modal).toHaveAttribute("data-active", "false");

    const thirdHeading = screen.getByRole("heading", {
      name: servicesContent.items[2].title,
    });
    const thirdLink = thirdHeading.closest("a") as HTMLElement;

    fireEvent.pointerEnter(thirdLink, { pointerType: "mouse" });
    expect(modal).toHaveAttribute("data-active", "true");
    expect(modal).toHaveAttribute("data-index", "2");

    fireEvent.pointerLeave(thirdLink, { pointerType: "mouse" });
    expect(modal).toHaveAttribute("data-active", "false");
  });

  it("tidak mengaktifkan hover modal untuk pointer sentuh (touch)", () => {
    render(<ServicesSection />);

    const modal = screen.getByTestId("service-hover-modal");
    const firstLink = screen
      .getByRole("heading", { name: servicesContent.items[0].title })
      .closest("a") as HTMLElement;

    fireEvent.pointerEnter(firstLink, { pointerType: "touch" });
    expect(modal).toHaveAttribute("data-active", "false");
  });
});
