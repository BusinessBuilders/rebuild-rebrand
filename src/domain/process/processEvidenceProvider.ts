import type { EvidenceProvider } from "../evidence.js";
import { BRAND } from "../../generatedBrand.js";
import { isRecordedProviderName } from "../evidenceProviderName.js";

export const PROCESS_PROVIDER = {
  id: "rea-process",
  name: `${BRAND.shortName} process capture`,
  version: "3",
} as const;

export const isProcessEvidenceProvider = (
  provider: EvidenceProvider,
): boolean =>
  provider.id === PROCESS_PROVIDER.id &&
  provider.version === PROCESS_PROVIDER.version &&
  (isRecordedProviderName(provider.name, PROCESS_PROVIDER.name) ||
    provider.name === `${BRAND.upstreamName} deterministic process harness`);
