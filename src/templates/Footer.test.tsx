import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { contactContent } from "@/content/contact";
import { navigationContent } from "@/content/navigation";

import { Footer } from "./Footer";

describe("Footer", () => {
  it("merender merek Arkadia, tagline, dan seluruh tautan navigasi", () => {
    render(<Footer />);

    expect(
      screen.getByRole("link", { name: navigationContent.brand.name }),
    ).toHaveAttribute("href", navigationContent.brand.href);
    expect(screen.getByText(contactContent.footer.tagline)).toBeInTheDocument();

    for (const link of navigationContent.links) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute(
        "href",
        link.href,
      );
    }
  });
});
