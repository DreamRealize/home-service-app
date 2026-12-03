import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { statsContent } from "@/content/stats";

import { StatsSection } from "./StatsSection";

describe("StatsSection", () => {
  it("merender judul dan ringkasan rekam jejak studio", () => {
    render(<StatsSection />);

    expect(
      screen.getByRole("heading", { name: statsContent.heading }),
    ).toBeInTheDocument();
    expect(screen.getByText(statsContent.lead)).toBeInTheDocument();
  });

  it("merender keempat metrik utama beserta angka dan deskripsinya", () => {
    render(<StatsSection />);

    for (const item of statsContent.items) {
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
