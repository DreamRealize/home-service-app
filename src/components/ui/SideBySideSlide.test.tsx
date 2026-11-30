import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { motionValue } from "motion/react";
import { describe, expect, it } from "vitest";

import { SideBySideSlide } from "./SideBySideSlide";

const DEFAULT_PROPS = {
  firstImage: "/images/hero-villa-sketch.png",
  secondImage: "/images/hero-villa.png",
  firstAlt: "Sketsa villa modern",
  secondAlt: "Villa modern terbangun",
  firstLabel: "Sketsa Konsep",
  secondLabel: "Hasil Terbangun",
  initialPosition: 46,
};

describe("SideBySideSlide", () => {
  it("merender kedua gambar perbandingan dan labelnya", () => {
    render(<SideBySideSlide {...DEFAULT_PROPS} />);

    expect(screen.getByAltText("Sketsa villa modern")).toBeInTheDocument();
    expect(screen.getByAltText("Villa modern terbangun")).toBeInTheDocument();
    expect(screen.getByText("Sketsa Konsep")).toBeInTheDocument();
    expect(screen.getByText("Hasil Terbangun")).toBeInTheDocument();
  });

  it("mengatur nilai slider awal sesuai initialPosition", () => {
    render(<SideBySideSlide {...DEFAULT_PROPS} />);

    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("aria-valuenow", "46");
    expect(slider).toHaveAttribute("aria-valuemin", "0");
    expect(slider).toHaveAttribute("aria-valuemax", "100");
  });

  it("menggeser posisi slider dengan tombol panah, Home, dan End", () => {
    render(<SideBySideSlide {...DEFAULT_PROPS} initialPosition={50} />);

    const slider = screen.getByRole("slider");

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider).toHaveAttribute("aria-valuenow", "55");

    fireEvent.keyDown(slider, { key: "ArrowLeft", shiftKey: true });
    expect(slider).toHaveAttribute("aria-valuenow", "40");

    fireEvent.keyDown(slider, { key: "Home" });
    expect(slider).toHaveAttribute("aria-valuenow", "0");

    fireEvent.keyDown(slider, { key: "End" });
    expect(slider).toHaveAttribute("aria-valuenow", "100");
  });

  it("memperbarui posisi saat kursor bergerak di atas kontainer", () => {
    const { container } = render(<SideBySideSlide {...DEFAULT_PROPS} />);
    const root = container.firstElementChild as HTMLElement;

    Object.defineProperty(root, "getBoundingClientRect", {
      value: () => ({
        left: 0,
        top: 0,
        width: 1000,
        height: 600,
        right: 1000,
        bottom: 600,
        x: 0,
        y: 0,
        toJSON: () => {},
      }),
    });

    fireEvent.pointerMove(root, { clientX: 750, pointerType: "mouse" });
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "75");
  });

  it("tidak mengubah posisi slider saat tombol di dalam children ditekan", () => {
    render(
      <SideBySideSlide {...DEFAULT_PROPS} initialPosition={46}>
        <button type="button">Konsultasi Gratis</button>
      </SideBySideSlide>,
    );

    const button = screen.getByRole("button", { name: "Konsultasi Gratis" });
    fireEvent.pointerDown(button, { clientX: 100, pointerType: "touch" });

    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "46");
  });

  it("mengikuti MotionValue progress dari kiri ke kanan tanpa handle slider", async () => {
    const progress = motionValue(0);
    render(<SideBySideSlide {...DEFAULT_PROPS} progress={progress} />);

    expect(screen.queryByRole("slider")).not.toBeInTheDocument();

    const sketchLayer = screen.getByAltText("Sketsa villa modern")
      .parentElement as HTMLElement;
    expect(sketchLayer.style.clipPath).toMatch(/^inset\(0(px)? 100% 0(px)? 0(px)?\)$/);

    act(() => {
      progress.set(100);
    });

    await waitFor(() => {
      expect(sketchLayer.style.clipPath).toMatch(/^inset\(0(px)? 0% 0(px)? 0(px)?\)$/);
    });
  });
});
