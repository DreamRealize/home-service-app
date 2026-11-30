import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ProjectItem } from "@/content/projects";

import { ProjectCard } from "./ProjectCard";

const SAMPLE_PROJECT: ProjectItem = {
  id: "villa-senja",
  title: "Villa Senja",
  meta: "Bali · 480 m²",
  href: "/#kontak",
  cornerStyle: "arch-tl",
  image: {
    src: "/images/project-villa-senja.png",
    alt: "Fasad Villa Senja di Bali",
  },
};

describe("ProjectCard", () => {
  it("merender judul proyek, metadata lokasi & luas, gambar, dan tautan aksesibel", () => {
    render(<ProjectCard project={SAMPLE_PROJECT} size="featured" />);

    expect(
      screen.getByRole("heading", { name: "Villa Senja" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Bali · 480 m²")).toBeInTheDocument();
    expect(
      screen
        .getByRole("img", { name: "Fasad Villa Senja di Bali" })
        .getAttribute("src"),
    ).toContain(encodeURIComponent("/images/project-villa-senja.png"));
    expect(
      screen.getByRole("link", { name: "Villa Senja — Bali · 480 m²" }),
    ).toHaveAttribute("href", "/#kontak");
  });

  it("menerapkan sudut melengkung arch-tl pada varian fitur dan tinggi standar pada varian standard", () => {
    const { container, rerender } = render(
      <ProjectCard project={SAMPLE_PROJECT} size="featured" />,
    );

    const featuredFrame = container.querySelector("div.overflow-hidden");
    expect(featuredFrame).toHaveClass("lg:rounded-tl-[200px]");
    expect(featuredFrame).toHaveClass("lg:h-[520px]");

    rerender(
      <ProjectCard
        project={{ ...SAMPLE_PROJECT, cornerStyle: "arch-bl" }}
        size="standard"
      />,
    );

    const standardFrame = container.querySelector("div.overflow-hidden");
    expect(standardFrame).toHaveClass("lg:rounded-bl-[200px]");
    expect(standardFrame).toHaveClass("lg:h-[460px]");
  });
});
