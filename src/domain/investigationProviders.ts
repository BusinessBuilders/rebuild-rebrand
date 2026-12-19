import { BRAND } from "../generatedBrand.js";
export const REA_WORKFLOW_PROVIDER = {
  id: "rea-workflow",
  name: `${BRAND.shortName} composed investigation workflow`,
  version: "1",
} as const;

export const ARTIFACT_GRAPH_PROVIDER = Object.freeze({
  id: "rea-artifact-graph",
  name: `${BRAND.shortName} safe artifact graph provider`,
  version: "1",
} as const);

export const MANAGED_STATIC_PROVIDER = Object.freeze({
  id: "rea-dotnet-static",
  name: `${BRAND.shortName} managed static analysis provider`,
  version: "1",
} as const);

export const PE_RESOURCES_PROVIDER = Object.freeze({
  id: "rea-pe-resources",
  name: `${BRAND.shortName} PE resource parser`,
  version: "1",
} as const);

export const PE_CERTIFICATES_PROVIDER = Object.freeze({
  id: "rea-pe-certificates",
  name: `${BRAND.shortName} PE certificate parser`,
  version: "1",
} as const);

export const PE_IMPORTS_PROVIDER = Object.freeze({
  id: "rea-pe-imports",
  name: `${BRAND.shortName} PE import parser`,
  version: "1",
} as const);

export const UNIFFI_LIBRARY_PROVIDER = Object.freeze({
  id: "rea-uniffi-library",
  name: `${BRAND.shortName} UniFFI library reader`,
  version: "1",
} as const);

export const WINDOWS_SHORTCUT_PROVIDER = Object.freeze({
  id: "rea-windows-shortcut",
  name: `${BRAND.shortName} Windows shortcut parser`,
  version: "1",
} as const);

export const DEVICETREE_PROVIDER = Object.freeze({
  id: "rea-devicetree",
  name: `${BRAND.shortName} flattened devicetree parser`,
  version: "1",
} as const);

export const ELF_NOTES_PROVIDER = Object.freeze({
  id: "rea-elf-notes",
  name: `${BRAND.shortName} ELF note parser`,
  version: "1",
} as const);

export const DWARF_UNITS_PROVIDER = Object.freeze({
  id: "rea-dwarf-units",
  name: `${BRAND.shortName} DWARF compile-unit parser`,
  version: "1",
} as const);

export const NATIVE_TOOLCHAIN_PROVIDER = Object.freeze({
  id: "rea-native-toolchain",
  name: `${BRAND.shortName} native toolchain marker search`,
  version: "1",
} as const);

export const ELF_DEBUG_LINK_PROVIDER = Object.freeze({
  id: "rea-elf-debug-link",
  name: `${BRAND.shortName} ELF debug-link parser`,
  version: "1",
} as const);

export const ELF_UNWIND_RANGES_PROVIDER = Object.freeze({
  id: "rea-elf-unwind-ranges",
  name: `${BRAND.shortName} ELF unwind range parser`,
  version: "1",
} as const);

export const APPLE_IPS_PROVIDER = Object.freeze({
  id: "rea-apple-ips",
  name: `${BRAND.shortName} Apple IPS parser`,
  version: "1",
} as const);
export const KERNEL_MODULE_PROVIDER = Object.freeze({
  id: "rea-kernel-module",
  name: `${BRAND.shortName} kernel module parser`,
  version: "1",
} as const);

export const ELF_DEPENDENCIES_PROVIDER = Object.freeze({
  id: "rea-elf-dependencies",
  name: `${BRAND.shortName} ELF dependency parser`,
  version: "1",
} as const);

export const NATIVE_INITIALIZERS_PROVIDER = Object.freeze({
  id: "rea-native-initializers",
  name: `${BRAND.shortName} ELF and Mach-O initializer parser`,
  version: "1",
} as const);

export const KERNEL_BUILD_CONFIG_PROVIDER = Object.freeze({
  id: "rea-kernel-build-config",
  name: `${BRAND.shortName} kernel build config parser`,
  version: "1",
} as const);

export const BYTE_ENTROPY_PROVIDER = Object.freeze({
  id: "byte-entropy",
  name: `${BRAND.shortName} byte entropy`,
  version: "1",
} as const);

export const FILE_STRINGS_PROVIDER = Object.freeze({
  id: "file-strings",
  name: `${BRAND.shortName} file strings`,
  version: "1",
} as const);

export const NATIVE_EXPORTS_PROVIDER = Object.freeze({
  id: "rea-native-exports",
  name: `${BRAND.shortName} PE/ELF export table reader`,
  version: "1",
} as const);

export const MANAGED_WORKFLOW_PROVIDER = {
  id: "rea-dotnet-workflows",
  name: `${BRAND.shortName} managed-code workflows`,
  version: "1",
} as const;

export const APPLE_APPLICATION_PROVIDER = {
  id: "rea-apple-application",
  name: `${BRAND.shortName} Apple application workflows`,
  version: "1",
} as const;

export const ANDROID_APPLICATION_PROVIDER = {
  id: "rea-android-application",
  name: `${BRAND.shortName} Android application workflows`,
  version: "1",
} as const;

export const HARMONY_APPLICATION_PROVIDER = {
  id: "rea-harmony-application",
  name: `${BRAND.shortName} HarmonyOS application workflows`,
  version: "1",
} as const;

export const WEB_SCRIPT_EXPORT_PROVIDER = {
  id: "rea-web-script-export",
  name: `${BRAND.shortName} captured script export`,
  version: "1",
} as const;

export const JAVASCRIPT_APPLICATION_PROVIDER = {
  id: "rea-javascript-application",
  name: `${BRAND.shortName} JavaScript application analyzer`,
  version: "1",
} as const;

export const JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER = {
  id: "rea-javascript-runtime-reconciliation",
  name: `${BRAND.shortName} JavaScript runtime reconciliation`,
  version: "1",
} as const;

export const ANALYSIS_VIEW_PROVIDER = {
  id: "rea-analysis-view",
  name: `${BRAND.shortName} analysis view projection`,
  version: "1",
} as const;

export const JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER = {
  id: "rea-javascript-application-workflows",
  name: `${BRAND.shortName} JavaScript application workflows`,
  version: "1",
} as const;

export const BUNDLE_COMPARISON_PROVIDER = {
  id: "rea-bundle-comparison",
  name: `${BRAND.shortName} Evidence bundle comparison`,
  version: "1",
} as const;

export const CHANGED_BEHAVIOR_PROVIDER = {
  id: "rea-changed-behavior",
  name: `${BRAND.shortName} changed behavior investigation`,
  version: "1",
} as const;

export const CALL_PATH_PROVIDER = {
  id: "rea-call-path",
  name: `${BRAND.shortName} call path reconstruction`,
  version: "1",
} as const;

export const STATIC_RUNTIME_PROVIDER = {
  id: "rea-static-runtime-correlation",
  name: `${BRAND.shortName} static/runtime correlation`,
  version: "1",
} as const;

export const RECONSTRUCTION_PROVIDER = {
  id: "rea-reconstruction-verifier",
  name: `${BRAND.shortName} reconstruction verifier`,
  version: "1",
} as const;

export const PE_UNWIND_RANGES_PROVIDER = Object.freeze({
  id: "rea-pe-unwind-ranges",
  name: `${BRAND.shortName} PE x64 exception-directory parser`,
  version: "1",
} as const);

export const MACHO_FUNCTION_STARTS_PROVIDER = Object.freeze({
  id: "rea-macho-function-starts",
  name: `${BRAND.shortName} Mach-O function-start parser`,
  version: "1",
} as const);

export const PE_LOAD_CONFIG_PROVIDER = Object.freeze({
  id: "rea-pe-load-config",
  name: `${BRAND.shortName} PE TLS/load-config parser`,
  version: "1",
} as const);

export const PE_OVERLAY_PROVIDER = Object.freeze({
  id: "rea-pe-overlay",
  name: `${BRAND.shortName} PE overlay parser`,
  version: "1",
} as const);

export const RELEASE_EXPOSURE_PROVIDER = Object.freeze({
  id: "rea-release-exposure",
  name: `${BRAND.shortName} release exposure audit`,
  version: "1",
} as const);

export const BINARY_HARDENING_PROVIDER = Object.freeze({
  id: "rea-binary-hardening",
  name: `${BRAND.shortName} binary hardening parser`,
  version: "1",
} as const);

export const ESP_NVS_PROVIDER = Object.freeze({
  id: "rea-esp-nvs",
  name: `${BRAND.shortName} ESP-IDF NVS partition decoder`,
  version: "1",
} as const);

export const FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER = Object.freeze({
  id: "rea-firmware-architecture-candidates",
  name: `${BRAND.shortName} firmware architecture candidate scanner`,
  version: "1",
} as const);

export const FIRMWARE_MMIO_PROVIDER = Object.freeze({
  id: "rea-firmware-mmio",
  name: `${BRAND.shortName} firmware MMIO access disassembler`,
  version: "1",
} as const);

export const FIRMWARE_VECTOR_TABLE_PROVIDER = Object.freeze({
  id: "rea-firmware-vector-table",
  name: `${BRAND.shortName} firmware vector table decoder`,
  version: "1",
} as const);
