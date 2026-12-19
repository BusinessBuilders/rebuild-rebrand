import { toolSetupRemediation } from "../domain/toolSetupRemediation.js";
import { BRAND } from "../generatedBrand.js";

export const KUNA_VERIFIED_VERSION = "1.1000";

export const KUNA_RELEASE_VERIFICATION_EXPLANATION = `At selection, ${BRAND.shortName} compared the reported version with its baseline, checked on macOS arm64. This does not authenticate or recheck the executable or guarantee support or results on this host.`;

export const KUNA_UNVERIFIED_VERSION_REMEDIATION = `To use the verified release, select Kuna ${KUNA_VERIFIED_VERSION} by setting REA_KUNA_COMMAND to its absolute executable path in the environment that starts ${BRAND.shortName}, then restart ${BRAND.shortName}. You may continue with the selected unverified release.`;

export const KUNA_PROVIDER_ID = "kuna";

export const KUNA_COMMAND_REMEDIATION = `Set REA_KUNA_COMMAND to the absolute path of a caller-supplied kuna executable (verified with ${KUNA_VERIFIED_VERSION}). ${BRAND.shortName} does not download, install or update Kuna.`;

export const KUNA_NOT_CONFIGURED_REMEDIATION = toolSetupRemediation(
  "kuna",
  KUNA_COMMAND_REMEDIATION,
);

export const KUNA_UNSUPPORTED_HOST_REMEDIATION = `Use Linux or macOS for the Kuna provider, or run ${BRAND.shortName} and Kuna inside WSL2 on Windows; see docs/kuna-provider.md#windows-with-wsl2.`;

export const KUNA_VERSION_PROBE_REMEDIATION =
  "Run the selected executable with --version: it must exit promptly and print `kuna <major>.<minor>`.";
