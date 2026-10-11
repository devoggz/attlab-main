import { describe, expect, it } from "vitest";
import { interleaveProjects } from "@/lib/utils/interleave-projects";

const p = (id: string, category: string) => ({ id, category });

describe("interleaveProjects", () => {
  it("alternates design and photography / film, keeping each kind's order", () => {
    const out = interleaveProjects([
      p("a", "Impact"),
      p("b", "Digital"),
      p("c", "Branding"),
      p("d", "Photography"),
      p("e", "Photography"),
      p("f", "Film"),
    ]);
    expect(out.map((x) => x.id)).toEqual(["a", "d", "b", "e", "c", "f"]);
  });

  it("starts with the kind of the first item", () => {
    const out = interleaveProjects([
      p("a", "Photography"),
      p("b", "Branding"),
      p("c", "Digital"),
    ]);
    expect(out.map((x) => x.id)).toEqual(["a", "b", "c"]);
  });

  it("appends the remainder when one kind runs out", () => {
    const out = interleaveProjects([
      p("a", "Branding"),
      p("b", "Digital"),
      p("c", "Print"),
      p("d", "Photography"),
    ]);
    expect(out.map((x) => x.id)).toEqual(["a", "d", "b", "c"]);
  });

  it("leaves a single-kind list alone", () => {
    const list = [p("a", "Photography"), p("b", "Film")];
    expect(interleaveProjects(list)).toEqual(list);
  });
});
