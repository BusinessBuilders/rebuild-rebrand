import { gt, valid } from "semver";

import { PRODUCT_IDENTITY } from "../identity.js";
import type { Result } from "../domain/result.js";
import type { OptionalProviderReadiness } from "../domain/OptionalProviderReadiness.js";
import {
  unresolvedMaintenanceClients,
  unresolvedMaintenanceRemediation,
  type IntegrationMaintenance,
} from "./UpdateMaintenance.js";
import { errorMessage } from "../kernel/errorMessage.js";

export interface NpmInstallation {
  readonly manager: "npm";
  readonly prefix: string;
  readonly packageRoot: string;
}

export interface BunInstallation {
  readonly manager: "bun";
  readonly globalDirectory: string;
  readonly packageRoot: string;
}

export type UpdateInstallation = NpmInstallation | BunInstallation;

export type UpdateOutput = "human" | "structured";

export type ReleaseLookupFailure =
  | { readonly kind: "unavailable"; readonly detail: string }
  | {
      readonly kind: "package-manager-unavailable";
      readonly manager: "npm" | "bun";
      readonly detail: string;
    }
  | { readonly kind: "unsupported-package-manager"; readonly detail: string }
  | { readonly kind: "invalid-metadata"; readonly detail: string };

export interface UpdateHost {
  sourceCheckout(): Promise<string | undefined>;
  installation(): Promise<UpdateInstallation | undefined>;
  latestVersion(
    installation: UpdateInstallation | undefined,
  ): Promise<Result<string, ReleaseLookupFailure>>;
  installVersion(
    installation: UpdateInstallation,
    version: string,
    output: UpdateOutput,
  ): Promise<Result<void, string>>;
  installedVersion(
    installation: UpdateInstallation,
  ): Promise<Result<string, string>>;
  planMaintenance(
    installation: UpdateInstallation,
  ): Promise<IntegrationMaintenance>;
  optionalProviderReadiness(
    installation: UpdateInstallation,
  ): Promise<readonly OptionalProviderReadiness[]>;
  close?(): Promise<string | undefined>;
}

export type UpdateResult = (
  | {
      readonly status: "current";
      readonly currentVersion: string;
      readonly latestVersion: string;
      readonly installMethod: UpdateInstallation["manager"] | "unknown";
      readonly optionalProviderReadiness?: readonly OptionalProviderReadiness[];
    }
  | {
      readonly status: "updated";
      readonly previousVersion: string;
      readonly latestVersion: string;
      readonly installedVersion: string;
      readonly installMethod: UpdateInstallation["manager"];
      readonly command: readonly string[];
      readonly maintenance: IntegrationMaintenance;
      readonly optionalProviderReadiness: readonly OptionalProviderReadiness[];
      readonly remediation: string;
    }
  | {
      readonly status: "failed";
      readonly currentVersion: string;
      readonly latestVersion: string | null;
      readonly reason:
        | "source-checkout"
        | "unknown-install-method"
        | "version-check"
        | "install"
        | "verification";
      readonly installedVersion?: string;
      readonly remediation: string;
    }
) & { readonly cleanupFailure?: string };

export const updateInstallCommand = (
  installation: UpdateInstallation,
  version: string,
): readonly string[] => {
  const release = `${PRODUCT_IDENTITY.packageName}@${version}`;
  const manager = installation.manager;
  switch (manager) {
    case "npm":
      return [
        "npm",
        "install",
        "--global",
        "--ignore-scripts",
        "--prefix",
        installation.prefix,
        release,
      ];
    case "bun":
      return ["bun", "add", "--global", "--ignore-scripts", release];
    default: {
      const exhaustive: never = manager;
      throw new TypeError(
        `Unhandled installation manager: ${String(exhaustive)}`,
      );
    }
  }
};

const versionCheckRemediation = (
  release: Result<string, ReleaseLookupFailure>,
): string => {
  if (release.ok) {
    return `${PRODUCT_IDENTITY.displayName} received invalid version metadata. Check the installed version and npm registry, then rerun ${PRODUCT_IDENTITY.cliBinary} update.`;
  }
  const failure = release.error;
  const kind = failure.kind;
  const detail = `${failure.detail}${failure.detail.endsWith(".") ? "" : "."}`;
  switch (kind) {
    case "unsupported-package-manager":
      return failure.detail;
    case "package-manager-unavailable":
      return `${PRODUCT_IDENTITY.displayName}'s local ${failure.manager} command failed: ${detail} Make ${failure.manager} available on PATH or repair its launcher, then rerun ${PRODUCT_IDENTITY.cliBinary} update.`;
    case "unavailable":
      return `${PRODUCT_IDENTITY.displayName} could not resolve the latest release: ${detail} Check the package-manager diagnostic and registry access, then rerun ${PRODUCT_IDENTITY.cliBinary} update.`;
    case "invalid-metadata":
      return `${PRODUCT_IDENTITY.displayName} could not resolve the latest release: ${detail} Check the npm release metadata, then rerun ${PRODUCT_IDENTITY.cliBinary} update.`;
    default: {
      const exhaustive: never = kind;
      throw new TypeError(
        `Unhandled release lookup failure: ${String(exhaustive)}`,
      );
    }
  }
};

export const runUpdate = async (
  currentVersion: string,
  host: UpdateHost,
  output: UpdateOutput = "human",
): Promise<UpdateResult> => {
  let result: UpdateResult | undefined;
  let primaryFailure: unknown;
  let failed = false;
  try {
    result = await runUpdateWorkflow(currentVersion, host, output);
  } catch (cause: unknown) {
    failed = true;
    primaryFailure = cause;
  }
  let cleanupFailure: string | undefined;
  try {
    cleanupFailure = await host.close?.();
  } catch (cause: unknown) {
    cleanupFailure = `Update resource cleanup failed: ${errorMessage(cause)}`;
  }
  if (failed) {
    if (cleanupFailure !== undefined)
      throw new AggregateError(
        [primaryFailure, new Error(cleanupFailure)],
        "Update failed and its resource cleanup remains incomplete.",
        { cause: primaryFailure },
      );
    throw primaryFailure;
  }
  if (result === undefined) throw new Error("Update result was not produced.");
  return cleanupFailure === undefined ? result : { ...result, cleanupFailure };
};

const runUpdateWorkflow = async (
  currentVersion: string,
  host: UpdateHost,
  output: UpdateOutput,
): Promise<UpdateResult> => {
  const checkout = await host.sourceCheckout();
  if (checkout !== undefined)
    return {
      status: "failed",
      currentVersion,
      latestVersion: null,
      reason: "source-checkout",
      remediation: `This copy of ${PRODUCT_IDENTITY.displayName} runs from a source checkout in ${checkout}, so ${PRODUCT_IDENTITY.cliBinary} update does not change it. To update it, run git pull in that folder, then npm run build:cached. You can ask your agent to run both commands.`,
    };
  const installation = await host.installation();
  const release = await host.latestVersion(installation);
  const latestVersion = release.ok ? release.value : null;
  const targetVersion = release.ok ? valid(release.value) : null;
  if (!release.ok || valid(currentVersion) === null || targetVersion === null)
    return {
      status: "failed",
      currentVersion,
      latestVersion,
      reason: "version-check",
      remediation: versionCheckRemediation(release),
    };
  if (!gt(targetVersion, currentVersion))
    return {
      status: "current",
      currentVersion,
      latestVersion: targetVersion,
      installMethod: installation?.manager ?? "unknown",
      ...(installation === undefined
        ? {}
        : {
            optionalProviderReadiness:
              await host.optionalProviderReadiness(installation),
          }),
    };
  if (installation === undefined)
    return {
      status: "failed",
      currentVersion,
      latestVersion: targetVersion,
      reason: "unknown-install-method",
      remediation: [
        `${PRODUCT_IDENTITY.displayName} could not confirm how this copy was installed. The update stopped before installation.`,
        `If you set up ${PRODUCT_IDENTITY.displayName} with npx, run npx ${PRODUCT_IDENTITY.packageSpecifier} setup to get the latest version and refresh your agents.`,
        `If you used the Linux curl installer, run npm_config_prefix="$HOME/.local" ${PRODUCT_IDENTITY.cliBinary} update. Use the prefix you installed ${PRODUCT_IDENTITY.displayName} into if it differs from $HOME/.local.`,
        "You can ask your agent to run the command. For other installations, update with the tool you originally used.",
      ].join(" "),
    };
  const installed = await host.installVersion(
    installation,
    targetVersion,
    output,
  );
  if (!installed.ok)
    return {
      status: "failed",
      currentVersion,
      latestVersion: targetVersion,
      reason: "install",
      remediation: `${PRODUCT_IDENTITY.displayName} could not install ${targetVersion} in ${installation.manager === "npm" ? installation.prefix : installation.globalDirectory}: ${installed.error}. Repair this ${installation.manager} installation, then rerun ${PRODUCT_IDENTITY.cliBinary} update.`,
    };
  const verified = await host.installedVersion(installation);
  if (!verified.ok || verified.value !== targetVersion)
    return {
      status: "failed",
      currentVersion,
      latestVersion: targetVersion,
      reason: "verification",
      ...(verified.ok ? { installedVersion: verified.value } : {}),
      remediation: `${installation.manager} completed, but ${PRODUCT_IDENTITY.displayName} could not verify ${targetVersion} in ${installation.packageRoot}: ${verified.ok ? `the executable reported ${verified.value}` : verified.error}. The installation may have changed; repair it before retrying.`,
    };
  const maintenance = await host.planMaintenance(installation);
  const optionalProviderReadiness =
    await host.optionalProviderReadiness(installation);
  const unresolved = unresolvedMaintenanceClients(maintenance);
  const unresolvedNotice =
    maintenance.status === "unavailable" || unresolved.length === 0
      ? ""
      : ` ${unresolvedMaintenanceRemediation(unresolved)}`;
  return {
    status: "updated",
    previousVersion: currentVersion,
    latestVersion: targetVersion,
    installedVersion: verified.value,
    installMethod: installation.manager,
    command: updateInstallCommand(installation, targetVersion),
    maintenance,
    optionalProviderReadiness,
    remediation: `${
      maintenance.status === "planned"
        ? `${PRODUCT_IDENTITY.displayName} is updated. Run the maintenance command to review and approve changes to existing ${PRODUCT_IDENTITY.displayName} integrations, then restart affected agents.`
        : maintenance.status === "unavailable"
          ? `${PRODUCT_IDENTITY.displayName} is updated. Integration maintenance could not be planned; inspect the maintenance diagnostic before changing configuration.`
          : `${PRODUCT_IDENTITY.displayName} is updated. Restart agents running this installation to load the new version.`
    }${unresolvedNotice}`,
  };
};
