import type { ProviderIdentity } from "../ports/AnalysisProvider.js";
import { BRAND } from "../generatedBrand.js";

export const V8_INSPECTOR_PROVIDER_IDENTITY: ProviderIdentity = Object.freeze({
  id: "rea-v8-inspector",
  name: `${BRAND.shortName} passive Node/Electron V8 Inspector provider`,
  version: "1",
});
