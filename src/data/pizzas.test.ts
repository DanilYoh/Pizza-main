import { describe, expect, it } from "vitest";
import { getDemoPizza, queryDemoPizzas } from "./pizzas";

describe("demo pizza catalogue", () => {
  it("filters, sorts and paginates without an external API", () => {
    const result = queryDemoPizzas({
      sortBy: "price",
      order: "asc",
      category: "1",
      search: "",
      currentPage: "1",
    });

    expect(result.map((pizza) => pizza.id)).toEqual([
      "pepperoni",
      "ham-mushrooms",
      "meat-feast",
    ]);
  });

  it("returns a product for the detail route", () => {
    expect(getDemoPizza("margherita")?.title).toBe("Маргарита");
  });
});
