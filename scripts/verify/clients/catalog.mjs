import assert from "node:assert/strict";
import { contractsForToolFamilies } from "../../../dist/contracts/toolFamilies.js";
import { readBrand } from "../../lib/brand.mjs";

const brand = readBrand();

const scopedFamilies = ["electron", "javascript-runtime"];

export function clientCatalogFixture(
  mode,
  readContracts = contractsForToolFamilies,
) {
  const scoped = mode === "scoped-chat";
  const all = readContracts(undefined);
  const expected = scoped ? readContracts(new Set(scopedFamilies)) : all;
  const assertNames = (names, prefix = "") => {
    assert.deepEqual(
      [...names].sort(),
      expected.map(({ name }) => prefix + name).sort(),
      `The native client must expose exactly the configured ${brand.shortName} catalog`,
    );
  };
  return {
    setupArguments: scoped ? ["--tool-families", scopedFamilies.join(",")] : [],
    assertNames,
    check(tools, prefix) {
      const known = new Set(all.map(({ name }) => prefix + name));
      const rea = tools.filter(({ name }) =>
        prefix ? name.startsWith(prefix) : known.has(name),
      );
      assertNames(
        rea.map(({ name }) => name),
        prefix,
      );
      return rea;
    },
  };
}
