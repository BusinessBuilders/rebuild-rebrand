export const PRODUCT_IDENTITY = {
  displayName: BRAND.shortName,
  fullName: BRAND.fullName,
  packageName: PACKAGE_METADATA.name,
  packageSpecifier: `${PACKAGE_METADATA.name}@latest`,
  registrationPackageSpecifier: `${PACKAGE_METADATA.name}@${PACKAGE_METADATA.version}`,
  packageVersion: PACKAGE_METADATA.version,
  cliBinary: BRAND.cliCommand,
  mcpCommand: `npx -y ${PACKAGE_METADATA.name}@${PACKAGE_METADATA.version} mcp`,
  mcpServerKey: BRAND.mcpServerKey,
  skillName: BRAND.skillName,
  skillVersion: PACKAGE_METADATA.skillVersion,
  configFileName: BRAND.configFileName,
} as const;

export const SDK_IDENTITY = {
  server: PACKAGE_METADATA.serverSdkVersion,
  client_test: PACKAGE_METADATA.clientSdkVersion,
  core: PACKAGE_METADATA.coreSdkVersion,
} as const;
import { BRAND } from "./generatedBrand.js";
import { PACKAGE_METADATA } from "./generatedPackageMetadata.js";
