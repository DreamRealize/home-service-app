import { describe, expect, it } from "vitest";

import { cn } from "./Helpers";

describe("cn", () => {
  it("menggabungkan class", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("mengabaikan nilai falsy", () => {
    expect(cn("a", false, undefined, null, "b")).toBe("a b");
  });

  it("menyelesaikan konflik class Tailwind", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});
