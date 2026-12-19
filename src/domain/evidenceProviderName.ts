import { BRAND } from "../generatedBrand.js";

const CURRENT_PREFIX = `${BRAND.shortName} `;
const UPSTREAM_PREFIX = `${BRAND.upstreamName} `;

export const isRecordedProviderName = (
  recorded: string,
  current: string,
): boolean =>
  recorded === current ||
  (current.startsWith(CURRENT_PREFIX) &&
    recorded === `${UPSTREAM_PREFIX}${current.slice(CURRENT_PREFIX.length)}`);
