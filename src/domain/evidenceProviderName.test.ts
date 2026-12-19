import { describe, expect, it } from "vitest";

import { BRAND } from "../generatedBrand.js";
import { ARTIFACT_COMPARISON_PROVIDER } from "./comparisonEvidenceIdentity.js";
import { isRecordedProviderName } from "./evidenceProviderName.js";
import {
  isProcessEvidenceProvider,
  PROCESS_PROVIDER,
} from "./process/processEvidenceProvider.js";

const suffix = ARTIFACT_COMPARISON_PROVIDER.name.slice(
  `${BRAND.shortName} `.length,
);

describe("recorded Evidence provider names", () => {
  it("accepts the current name and the same provider under each former product name", () => {
    expect(BRAND.formerShortNames.length).toBeGreaterThan(0);
    expect(
      isRecordedProviderName(
        ARTIFACT_COMPARISON_PROVIDER.name,
        ARTIFACT_COMPARISON_PROVIDER.name,
      ),
    ).toBe(true);
    for (const former of BRAND.formerShortNames)
      expect(
        isRecordedProviderName(
          `${former} ${suffix}`,
          ARTIFACT_COMPARISON_PROVIDER.name,
        ),
      ).toBe(true);
  });

  it.each([
    [
      "another provider under a former name",
      `${BRAND.formerShortNames[0]} other analyzer`,
    ],
    ["an unrelated product prefix", `Other ${suffix}`],
    [
      "a former name without its separator",
      `${BRAND.formerShortNames[0]}${suffix}`,
    ],
    ["the bare provider description", suffix],
  ])("refuses %s", (_case, recorded) => {
    expect(
      isRecordedProviderName(recorded, ARTIFACT_COMPARISON_PROVIDER.name),
    ).toBe(false);
  });

  it("only translates names that carry the current product name", () => {
    expect(
      isRecordedProviderName(`${BRAND.formerShortNames[0]} Rizin`, "Rizin"),
    ).toBe(false);
  });

  it("recognises process Evidence recorded under a former product name", () => {
    const processSuffix = PROCESS_PROVIDER.name.slice(
      `${BRAND.shortName} `.length,
    );
    for (const former of BRAND.formerShortNames)
      expect(
        isProcessEvidenceProvider({
          ...PROCESS_PROVIDER,
          name: `${former} ${processSuffix}`,
        }),
      ).toBe(true);
    expect(
      isProcessEvidenceProvider({ ...PROCESS_PROVIDER, version: "2" }),
    ).toBe(false);
  });
});
