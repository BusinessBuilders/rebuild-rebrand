import { describe, expect, it } from "vitest";

import {
  clientRegistrationLauncherEntry,
  legacyClientServerPath,
  shadowedClientServers,
  withClientServers,
  parseClientConfiguration,
} from "./ClientConfigurationDocument.js";
import { clientConfigurationForWrite } from "./ClientConfigurationFiles.js";
import { BRAND } from "../generatedBrand.js";

const parsed = (text: string) => {
  const result = parseClientConfiguration(text, "muse");
  if (!result.ok)
    throw new Error(`expected a document, got ${result.error.kind}`);
  return result.value;
};

describe("Muse Code settings", () => {
  it("reads servers from the canonical table", () => {
    const document = parsed(
      `{"schema_version":1,"mcpServers":{"${BRAND.mcpServerKey}":{"type":"stdio","command":"${BRAND.cliCommand}"}}}`,
    );
    expect(Object.keys(document.servers)).toEqual(["rea"]);
  });

  it("refuses a document that holds both spellings", () => {
    const result = parseClientConfiguration(
      '{"schema_version":1,"mcpServers":{},"mcp_servers":{}}',
      "muse",
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.kind).toBe("shape");
    expect(result.error.detail).toContain("mcp_servers");
  });

  it("keeps a document on its legacy table instead of adding the canonical one", () => {
    const document = parsed(
      `{"schema_version":1,"mcp_servers":{"${BRAND.mcpServerKey}":{"type":"stdio","command":"${BRAND.cliCommand}"}}}`,
    );
    expect(Object.keys(document.servers)).toEqual(["rea"]);
    expect(document.serversPath[0]).toBe("mcp_servers");
  });

  it("keeps unrelated settings when the table is present", () => {
    const document = parsed(
      '{"schema_version":1,"theme":"dark","mcpServers":{}}',
    );
    expect(document.document.theme).toBe("dark");
    expect(document.document.schema_version).toBe(1);
  });
});

describe("Muse Code registration launcher entry", () => {
  it("carries the stdio type a fresh row needs", () => {
    expect(
      clientRegistrationLauncherEntry("muse", [BRAND.cliCommand, "mcp"]),
    ).toEqual({
      type: "stdio",
      command: BRAND.cliCommand,
      args: ["mcp"],
    });
  });
});

describe("Muse Code write fragment", () => {
  const written = (text: string) => {
    const parsed = parseClientConfiguration(text, "muse");
    if (!parsed.ok)
      throw new Error(`expected a document, got ${parsed.error.kind}`);
    const forWrite = clientConfigurationForWrite(parsed.value, [parsed.value]);
    if (!forWrite.ok) throw forWrite.error;
    return forWrite.value.document;
  };

  it("writes the schema version a fresh document lacks", () => {
    expect(written('{"mcpServers":{}}')).toMatchObject({ schema_version: 1 });
  });

  it("keeps the supported version a caller already declared", () => {
    expect(written('{"schema_version":1,"mcpServers":{}}')).toMatchObject({
      schema_version: 1,
    });
  });

  it.each([2, 3, "1", null])(
    "refuses unsupported schema version %j",
    (version) => {
      const text = JSON.stringify({ schema_version: version, mcpServers: {} });
      expect(parseClientConfiguration(text, "muse").ok).toBe(false);
      expect(parseClientConfiguration(text, "muse", "preserve").ok).toBe(true);
    },
  );
});

describe("Muse Code dual-table documents", () => {
  const dual = `{"schema_version":1,"mcpServers":{"${BRAND.mcpServerKey}":{"type":"stdio","command":"${BRAND.cliCommand}"}},"mcp_servers":{}}`;

  it("refuses a write that would have to choose a table", () => {
    const refused = parseClientConfiguration(dual, "muse");
    expect(refused.ok).toBe(false);
    if (refused.ok) return;
    expect(refused.error.kind).toBe("shape");
  });

  it("reads both tables when a removal asks it to", () => {
    const preserved = parseClientConfiguration(dual, "muse", "preserve");
    expect(preserved.ok).toBe(true);
    if (!preserved.ok) return;
    expect(Object.keys(preserved.value.servers)).toEqual(["rea"]);
    expect(preserved.value.document.mcp_servers).toEqual({});
  });
});

it("exposes a legacy-only row to a removal read", () => {
  const preserved = parseClientConfiguration(
    `{"schema_version":1,"mcpServers":{},"mcp_servers":{"${BRAND.mcpServerKey}":{"type":"stdio","command":"${BRAND.cliCommand}"}}}`,
    "muse",
    "preserve",
  );
  expect(preserved.ok).toBe(true);
  if (!preserved.ok) return;
  expect(Object.keys(preserved.value.legacyServers)).toEqual(["rea"]);
});

describe("Muse Code schema version type", () => {
  const stringVersion = '{"schema_version":"1","mcpServers":{}}';

  it("refuses a write over a non-numeric version", () => {
    const refused = parseClientConfiguration(stringVersion, "muse");
    expect(refused.ok).toBe(false);
    if (refused.ok) return;
    expect(refused.error.kind).toBe("shape");
  });

  it("still reads the document for a removal", () => {
    const preserved = parseClientConfiguration(
      stringVersion,
      "muse",
      "preserve",
    );
    expect(preserved.ok).toBe(true);
  });
});

it("removes a legacy row from its own table while preserving both tables", () => {
  const input = {
    schema_version: "1",
    mcpServers: { canonicalPeer: { command: "peer-a" } },
    mcp_servers: {
      [BRAND.mcpServerKey]: { command: BRAND.cliCommand },
      legacyPeer: { command: "peer-b" },
    },
  };
  const result = parseClientConfiguration(
    JSON.stringify(input),
    "muse",
    "preserve",
  );
  if (!result.ok) throw result.error;
  expect(legacyClientServerPath(result.value, BRAND.mcpServerKey)).toEqual([
    "mcp_servers",
    BRAND.mcpServerKey,
  ]);
  expect(
    withClientServers(
      result.value,
      result.value.servers,
      process.platform,
      BRAND.mcpServerKey,
    ),
  ).toEqual({
    ...input,
    mcp_servers: { legacyPeer: { command: "peer-b" } },
  });
});

it("does not present one legacy-spelled table as two physical tables", () => {
  const result = parseClientConfiguration(
    `{"schema_version":1,"mcp_servers":{"${BRAND.mcpServerKey}":{"command":"${BRAND.cliCommand}"}}}`,
    "muse",
    "preserve",
  );
  if (!result.ok) throw result.error;
  expect(result.value.serversPath).toEqual(["mcp_servers"]);
  expect(result.value.legacyServers).toEqual({});
  expect(
    legacyClientServerPath(result.value, BRAND.mcpServerKey),
  ).toBeUndefined();
});

it("retains the legacy path when another OpenCode layer selects V2", () => {
  const legacy = parseClientConfiguration(
    `{"mcp":{"${BRAND.mcpServerKey}":{"type":"local","command":["${BRAND.cliCommand}","mcp"]}}}`,
    "opencode",
  );
  const native = parseClientConfiguration('{"mcp":{"servers":{}}}', "opencode");
  if (!legacy.ok || !native.ok)
    throw new Error("Expected both OpenCode layers");
  const promoted = clientConfigurationForWrite(legacy.value, [
    legacy.value,
    native.value,
  ]);
  if (!promoted.ok) throw promoted.error;
  expect(legacyClientServerPath(promoted.value, BRAND.mcpServerKey)).toEqual([
    "mcp",
    BRAND.mcpServerKey,
  ]);
});

it("exposes shadowed Muse legacy rows to the ownership check", () => {
  const raw = `{"schema_version":1,"mcpServers":{},"mcp_servers":{"${BRAND.mcpServerKey}":{"command":"foreign"},"${BRAND.mcpServerKey}":{"command":"${BRAND.cliCommand}","args":["mcp"]}}}`;
  const result = parseClientConfiguration(raw, "muse", "preserve");
  if (!result.ok) throw result.error;
  expect(
    shadowedClientServers(raw, result.value, BRAND.mcpServerKey).legacyServers,
  ).toEqual([{ command: "foreign" }]);
});
