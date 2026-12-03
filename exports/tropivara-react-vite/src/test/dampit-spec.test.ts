import { describe, expect, it } from "vitest";
import { getProduct, getOrigin } from "@/data/products";

const p = getProduct("dampit-natural-grade-1")!;
const o = getOrigin("dampit");

describe("Dampit Robusta (TV-13) specification", () => {
  it("publishes the full bean and cup details", () => {
    expect(p.ref).toBe("TV-13");
    expect(o.location).toBe("Malang · East Java");
    expect(o.altitude).toBe("Approx. 800–1,100 masl");
    expect(p.variety?.en).toBe("Indigenous Dampit lines, including Tugusari");
    expect(p.variety?.id).toBe("Varietas lokal Dampit, termasuk Tugusari");
    expect(p.moisture).toBe("Approx. 11–12%");
    expect(p.color?.en).toBe("Even greyish-green");
    expect(p.shape?.en).toContain("Oval");
    for (const field of [p.aroma, p.body, p.acidity, p.bitterness, p.aftertaste]) {
      expect(field?.en).toBeTruthy();
      expect(field?.id).toBeTruthy();
    }
  });

  it("is reworded away from the supplier's own wording", () => {
    const supplier = [
      "Dry Natural", "±11–12%", "Local Dampit / Tugusari", "Greyish green, uniform",
      "Oval, slightly rough surface", "Chocolaty, Nutty, Herbs, Spice", "Medium to Full",
      "High, Bold",
    ];
    const mine = [
      p.process.en, p.process.id, p.variety?.en, p.variety?.id, p.moisture, p.color?.en, p.color?.id,
      p.shape?.en, p.shape?.id, p.aroma?.en, p.aroma?.id, p.body?.en, p.body?.id,
      p.acidity?.en, p.acidity?.id, p.bitterness?.en, p.bitterness?.id,
      p.aftertaste?.en, p.aftertaste?.id, o.location, o.altitude,
    ].join(" | ");
    for (const s of supplier) expect(mine).not.toContain(s);
  });
});
