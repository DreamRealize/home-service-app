import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { statsContent } from "@/content/stats";

import { StatsSection } from "./StatsSection";

describe("StatsSection", () => {
  it("merender eyebrow, judul, pilar nilai, dan rating klien", () => {
    render(<StatsSection />);

    expect(screen.getByText(statsContent.eyebrow)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: statsContent.heading }),
    ).toBeInTheDocument();
    expect(screen.getByText(statsContent.rating.score)).toBeInTheDocument();
    expect(screen.getByText(statsContent.rating.caption)).toBeInTheDocument();

    for (const pillar of statsContent.pillars) {
      expect(screen.getByText(pillar.label)).toBeInTheDocument();
    }
  });

  it("merender keempat metrik ledger beserta indeks dan deskripsinya", () => {
    render(<StatsSection />);

    for (const item of statsContent.items) {
      expect(screen.getByText(item.index)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: item.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(item.description)).toBeInTheDocument();
      expect(
        screen.getAllByText(String(item.value)).length,
      ).toBeGreaterThanOrEqual(1);
    }
  });
});
