import { BRAND } from "../generatedBrand.js";

const CURRENT_PREFIX = `${BRAND.shortName} `;

export const isRecordedProviderName = (
  recorded: string,
  current: string,
): boolean =>
  recorded === current ||
  (current.startsWith(CURRENT_PREFIX) &&
    BRAND.formerShortNames.some(
      (former) =>
        recorded === `${former} ${current.slice(CURRENT_PREFIX.length)}`,
    ));
