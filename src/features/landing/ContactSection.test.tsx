import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { contactContent } from "@/content/contact";

import { ContactSection } from "./ContactSection";

describe("ContactSection", () => {
  it("merender heading, detail studio, dan seluruh kontrol formulir", () => {
    render(<ContactSection />);

    expect(
      screen.getByRole("heading", { name: contactContent.heading }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nama lengkap")).toBeInTheDocument();
    expect(screen.getByLabelText("Email atau WhatsApp")).toBeInTheDocument();
    expect(screen.getByLabelText("Kota lokasi proyek")).toBeInTheDocument();
    expect(screen.getByLabelText("Kebutuhan utama")).toBeInTheDocument();
  });

  it("menampilkan pesan validasi inline bila field wajib kosong", () => {
    render(<ContactSection />);

    fireEvent.click(
      screen.getByRole("button", { name: contactContent.form.submitLabel }),
    );

    expect(
      screen.getByText("Tuliskan nama lengkap Anda minimal 2 karakter."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Masukkan alamat email atau nomor WhatsApp yang valid."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sebutkan kota lokasi lahan atau bangunan Anda."),
    ).toBeInTheDocument();
  });

  it("menampilkan konfirmasi saat data valid dikirim dan dapat direset", () => {
    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText("Nama lengkap"), {
      target: { value: "Raka Pradipta" },
    });
    fireEvent.change(screen.getByLabelText("Email atau WhatsApp"), {
      target: { value: "raka@contoh.id" },
    });
    fireEvent.change(screen.getByLabelText("Kota lokasi proyek"), {
      target: { value: "Bandung" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: contactContent.form.submitLabel }),
    );

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: contactContent.form.successTitle }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: contactContent.form.resetLabel }),
    );

    expect(screen.getByLabelText("Nama lengkap")).toHaveValue("");
  });
});
