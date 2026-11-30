import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Tag } from "./Tag";

describe("Tag", () => {
  it("merender teks tag", () => {
    render(<Tag>Residensial</Tag>);

    expect(screen.getByText("Residensial")).toBeInTheDocument();
  });

  it("memakai warna sand dan pill secara default", () => {
    render(<Tag>Residensial</Tag>);

    expect(screen.getByText("Residensial")).toHaveClass(
      "rounded-pill",
      "bg-sand",
      "text-ink",
    );
  });

  it("mendukung varian outline dan className tambahan", () => {
    render(
      <Tag variant="outline" className="uppercase">
        Komersial
      </Tag>,
    );

    expect(screen.getByText("Komersial")).toHaveClass(
      "border-line",
      "uppercase",
    );
  });
});
