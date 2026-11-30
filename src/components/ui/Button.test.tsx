import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button, ButtonLink } from "./Button";

describe("Button", () => {
  it("merender label tombol", () => {
    render(<Button>Konsultasi Gratis</Button>);

    expect(
      screen.getByRole("button", { name: "Konsultasi Gratis" }),
    ).toBeInTheDocument();
  });

  it("memakai gaya primary clay dan pill secara default", () => {
    render(<Button>Konsultasi Gratis</Button>);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("rounded-pill", "bg-clay", "text-white");
    expect(button.querySelector("svg")).toBeInTheDocument();
  });

  it("memakai border ink tanpa panah pada varian ghost", () => {
    render(<Button variant="ghost">Lihat Proyek</Button>);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("border-ink", "text-ink");
    expect(button.querySelector("svg")).not.toBeInTheDocument();
  });

  it("memakai teks dan border paper tanpa panah pada varian ghostLight", () => {
    render(<Button variant="ghostLight">Lihat Proyek</Button>);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("text-paper");
    expect(button.querySelector("svg")).not.toBeInTheDocument();
  });

  it("menggabungkan className tambahan", () => {
    render(<Button className="mt-4">Konsultasi Gratis</Button>);

    expect(screen.getByRole("button")).toHaveClass("mt-4");
  });
});

describe("ButtonLink", () => {
  it("merender link dengan href", () => {
    render(
      <ButtonLink href="/design-system" variant="ghost">
        Lihat Proyek
      </ButtonLink>,
    );

    expect(screen.getByRole("link", { name: "Lihat Proyek" })).toHaveAttribute(
      "href",
      "/design-system",
    );
  });
});
