import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AnimatedCounter } from "./AnimatedCounter";

describe("AnimatedCounter", () => {
  it("merender nilai target secara aksesibel dengan tabular-nums", () => {
    const { container } = render(<AnimatedCounter value={320} />);

    expect(screen.getAllByText("320")).toHaveLength(2);
    expect(container.firstElementChild).toHaveClass("tabular-nums");
  });

  it("menggabungkan className tambahan", () => {
    const { container } = render(
      <AnimatedCounter value={98} className="text-ink" />,
    );

    expect(container.firstElementChild).toHaveClass("tabular-nums", "text-ink");
  });
});
