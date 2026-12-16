import { describe, expect, it } from "@tp/test";

describe("shuffle<T>", () => {
  it("returns a new array without changing the input", () => {
    const input = Object.freeze([1, 2, 3, 4]);
    const result = shuffle(input);
    expect(result === input).to.equal(false);
    expect(input.join()).to.equal("1,2,3,4");
  });

  it("preserves every element, including duplicates", () => {
    expect(shuffle(["b", "a", "b", "c"]).sort().join()).to.equal("a,b,b,c");
  });

  it("handles empty arrays and a single object", () => {
    expect(shuffle([]).length).to.equal(0);
    const item = { id: 1 };
    expect(shuffle([item])[0]).to.equal(item);
  });

  it("can produce different orders for the same input", () => {
    // Use a reproducible sequence so a valid shuffle cannot fail by chance.
    const random = Math.random;
    let seed = 42;
    const orders = new Set<string>();
    try {
      Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 8; i++) orders.add(shuffle([1, 2, 3, 4, 5]).join());
    } finally {
      Math.random = random;
    }
    expect(orders.size, "All 8 calls returned the same order").to.be.greaterThan(1);
  });
});
