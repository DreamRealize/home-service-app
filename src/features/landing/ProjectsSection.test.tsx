import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { projectsContent } from "@/content/projects";

import { ProjectsSection } from "./ProjectsSection";

describe("ProjectsSection", () => {
  it("merender eyebrow, judul utama, tombol semua proyek, dan kelima proyek pilihan", () => {
    render(<ProjectsSection />);

    expect(screen.getByText(projectsContent.eyebrow)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: projectsContent.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: projectsContent.cta.label }),
    ).toHaveAttribute("href", projectsContent.cta.href);

    const allProjects = [
      ...projectsContent.featuredRow,
      ...projectsContent.secondaryRow,
    ];

    for (const project of allProjects) {
      expect(
        screen.getByRole("heading", { name: project.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(project.meta)).toBeInTheDocument();
      expect(
        screen
          .getByRole("img", { name: project.image.alt })
          .getAttribute("src"),
      ).toContain(encodeURIComponent(project.image.src));
    }
  });
});
