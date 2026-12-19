import { expect, it } from "vitest";

import { BRAND } from "../generatedBrand.js";
import { TOOL_CONTRACTS } from "./toolContracts.js";

const CLIENT_TOOL_NAME_LIMIT = 64;

it("keeps every client-qualified tool name within the common 64-character limit", () => {
  const prefix = `mcp__${BRAND.mcpServerKey}__`;
  const names = TOOL_CONTRACTS.map(({ name }) => `${prefix}${name}`);
  expect(names.length).toBeGreaterThan(0);
  expect(names.filter((name) => name.length > CLIENT_TOOL_NAME_LIMIT)).toEqual(
    [],
  );
});
