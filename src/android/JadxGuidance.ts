import { BRAND } from "../generatedBrand.js";
import { JADX_RELEASE } from "./JadxRelease.js";

export const JADX_JAR_CONFIGURATION_REMEDIATION = `Download the jadx-headless-mcp ${JADX_RELEASE.version} release JAR from ${JADX_RELEASE.url}, verify SHA-256 ${JADX_RELEASE.sha256}, and set REA_JADX_MCP_JAR to its absolute path. ${BRAND.shortName} does not download or install it.`;

export const JADX_JAVA_RUNTIME_REMEDIATION = `Select a full JDK including jdk.compiler via JAVA_HOME or PATH, then verify it with java --list-modules. ${BRAND.shortName} does not install Java.`;

export const JADX_JVM_OPTIONS_REMEDIATION =
  "Set REA_JADX_HEAP_MIB to a positive integer (heap size in MiB) and REA_JADX_ACTIVE_PROCESSOR_COUNT to a positive integer within the JVM's signed 32-bit range.";

export const JADX_HEAP_REMEDIATION = `Increase REA_JADX_HEAP_MIB (MiB) in the environment that starts ${BRAND.shortName}, within the host or container memory budget. ${BRAND.shortName} passes it as an explicit -Xmx, so JAVA_TOOL_OPTIONS and JDK_JAVA_OPTIONS set the heap only while it is unset, and _JAVA_OPTIONS overrides it. An observed heap is this run's limit, not the heap the APK requires.`;

export const JADX_UNSUPPORTED_HOST_REMEDIATION =
  "Use Linux, macOS, or Windows x64 with its bundled native controls for Android JADX analysis.";

export const JADX_WINDOWS_NATIVE_REMEDIATION = `Use a matching current Windows x64 ${BRAND.shortName} package with its bundled native controls. The native failure above identifies the failed constraint; Java installation or registration changes cannot enable a missing native backend.`;

export const JADX_JAVA_PROBE_REMEDIATION = `Verify the selected Java launcher with java --list-modules: it must start promptly and emit a concise module listing including a parseable java.base version. ${BRAND.shortName} does not install Java.`;

export const JADX_LIMITATIONS = [
  "Static decompiler observations do not establish runtime behavior; the APK is never executed.",
  "Method signatures use provider display types; DEX prototypes come from frozen JADX metadata. Display names may be aliases, and overload indices are local to this engine and artifact.",
  "Class inventories use parsed metadata before code generation, including synthetic members that may be omitted from decompiled source. Source positions remain unknown.",
  "Incoming reference totals count JADX using nodes. Direct invoke entries within a using method report raw DEX code-unit offsets and method indexes, but coverage is limited to those nodes and directly matched invokes; it does not establish every possible dynamic or reflective call site.",
  `Manifest summaries are parsed once by ${BRAND.shortName}'s bridge from the exact root AndroidManifest.xml resource, using namespace-aware XML attributes; decoded XML is retained. These summaries do not verify APK signatures, split APKs or Android runtime capture.`,
] as const;
