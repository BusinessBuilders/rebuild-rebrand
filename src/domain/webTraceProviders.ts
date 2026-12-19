import { BRAND } from "../generatedBrand.js";
export const WEB_SOURCE_LOCATION_PROVIDER = {
  id: "rea-web-source-location",
  name: `${BRAND.shortName} captured source-map point trace`,
  version: "1",
} as const;
export const WEB_MODULE_TRACE_PROVIDER = {
  id: "rea-web-module-trace",
  name: `${BRAND.shortName} captured module relationship trace`,
  version: "1",
} as const;
