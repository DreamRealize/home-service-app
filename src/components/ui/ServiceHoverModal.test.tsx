import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  type ServiceHoverItem,
  ServiceHoverModal,
} from "./ServiceHoverModal";

const ITEMS: readonly ServiceHoverItem[] = [
  {
    id: "arsitektur",
    src: "/images/service-architecture-sketch.svg",
    alt: "Sketsa elevasi arsitektur",
    caption: "Elevasi & Studi Massa",
  },
  {
    id: "konstruksi",
    src: "/images/service-construction-sketch.svg",
    alt: "Sketsa potongan struktur",
    caption: "Potongan Struktur",
  },
];

describe("ServiceHoverModal", () => {
  it("merender seluruh pratinjau sketsa, caption, dan badge cursorLabel", () => {
    render(
      <ServiceHoverModal
        items={ITEMS}
        active={false}
        index={0}
        cursorLabel="Lihat"
      />,
    );

    const root = screen.getByTestId("service-hover-modal");
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).toHaveAttribute("data-active", "false");
    expect(root).toHaveAttribute("data-index", "0");

    expect(screen.getByAltText("Sketsa elevasi arsitektur")).toBeInTheDocument();
    expect(screen.getByAltText("Sketsa potongan struktur")).toBeInTheDocument();
    expect(screen.getByText("Elevasi & Studi Massa")).toBeInTheDocument();
    expect(screen.getByText("Potongan Struktur")).toBeInTheDocument();
    expect(screen.getByText("Lihat")).toBeInTheDocument();
  });

  it("memperbarui status aktif dan indeks ter-clamp saat prop berubah", () => {
    const { rerender } = render(
      <ServiceHoverModal
        items={ITEMS}
        active={true}
        index={1}
        cursorLabel="Lihat"
      />,
    );

    const root = screen.getByTestId("service-hover-modal");
    expect(root).toHaveAttribute("data-active", "true");
    expect(root).toHaveAttribute("data-index", "1");

    rerender(
      <ServiceHoverModal
        items={ITEMS}
        active={true}
        index={99}
        cursorLabel="Lihat"
      />,
    );
    expect(root).toHaveAttribute("data-index", "1");
  });

  it("menerima event pointermove pada window tanpa error", () => {
    render(
      <ServiceHoverModal
        items={ITEMS}
        active={true}
        index={0}
        cursorLabel="Lihat"
      />,
    );

    fireEvent.pointerMove(window, { clientX: 420, clientY: 280, pointerType: "mouse" });
    fireEvent.pointerMove(window, { clientX: 120, clientY: 180, pointerType: "touch" });

    expect(screen.getByTestId("service-hover-modal")).toHaveAttribute(
      "data-active",
      "true",
    );
  });
});
