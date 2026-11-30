import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { aboutContent } from "@/content/about";

import { AboutSection } from "./AboutSection";

describe("AboutSection", () => {
  it("merender eyebrow, judul utama, paragraf narasi, dan lencana studio", () => {
    render(<AboutSection />);

    expect(screen.getByText(aboutContent.eyebrow)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: aboutContent.heading.full }),
    ).toBeInTheDocument();
    expect(screen.getByText(aboutContent.body)).toBeInTheDocument();
    expect(screen.getByText(aboutContent.badge.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(aboutContent.badge.label)).toBeInTheDocument();
  });

  it("merender kedua foto arsitektural, prinsip studio, dan tautan aksi", () => {
    render(<AboutSection />);

    expect(
      screen.getByAltText(aboutContent.media.primary.alt),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(aboutContent.media.detail.alt),
    ).toBeInTheDocument();

    for (const principle of aboutContent.principles) {
      expect(screen.getByText(principle.index)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: principle.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(principle.description)).toBeInTheDocument();
    }

    const ctaLink = screen.getByRole("link", { name: aboutContent.cta.label });
    expect(ctaLink).toHaveAttribute("href", aboutContent.cta.href);

    const secondaryLink = screen.getByRole("link", {
      name: aboutContent.secondaryLink.label,
    });
    expect(secondaryLink).toHaveAttribute(
      "href",
      aboutContent.secondaryLink.href,
    );
  });
});
