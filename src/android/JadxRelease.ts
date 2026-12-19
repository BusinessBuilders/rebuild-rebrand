import { readFileSync } from "node:fs";

export const JADX_RELEASE = Object.freeze({
  version: "0.8.0",
  revision: "2b2a560e8035169f75e3c4f1695e773f9c0eebd0",
  sha256: "4b9a01c23845c123c217840182d2b5f2c26a7ca20dec3d08810b310fc80a2372",
  url: "https://github.com/1013503897/jadx-headless-mcp/releases/download/v0.8.0/jadx-headless-mcp-0.8.0-all.jar",
});

export const JADX_BRIDGE_SOURCE_URL = new URL(
  "../../bridge/android/ReaJadxBridge.java",
  import.meta.url,
);

export interface JadxBridgeIdentity {
  readonly name: string;
  readonly version: string;
}

function* javaPieces(
  source: string,
): Generator<{ readonly text: string; readonly depth: number }> {
  let depth = 0;
  let index = 0;
  while (index < source.length) {
    const character = source[index] ?? "";
    const next = source[index + 1];
    let end = index + 1;
    let text = character;
    if (character === "/" && (next === "/" || next === "*")) {
      const close =
        next === "/"
          ? source.indexOf("\n", index)
          : source.indexOf("*/", index + 2);
      end = close === -1 ? source.length : next === "/" ? close : close + 2;
      text = " ";
    } else if (character === '"' || character === "'") {
      while (end < source.length && source[end] !== character)
        end += source[end] === "\\" ? 2 : 1;
      end += 1;
      text = source.slice(index, end);
    }
    if (text === "}") depth -= 1;
    yield { text, depth };
    if (text === "{") depth += 1;
    index = end;
  }
}

const topLevelClassMembers = (
  source: string,
  className: string,
): JadxBridgeSourceRead<string> => {
  const declaresClass = new RegExp(
    String.raw`(?:^|\s)class\s+${className}(?![\w$])`,
    "u",
  );
  let members = "";
  let header = "";
  let inClass = false;
  let classBodies = 0;
  for (const { text, depth } of javaPieces(source)) {
    if (depth === 0 && text === "{") {
      inClass = declaresClass.test(header);
      if (inClass) classBodies += 1;
      header = "";
    } else if (depth === 0)
      header = text === ";" || text === "}" ? "" : header + text;
    else if (depth === 1 && inClass)
      members += text === "{" || text === "}" ? " " : text;
  }
  return classBodies === 1
    ? { ok: true, value: members }
    : {
        ok: false,
        error: `The JADX bridge source must declare top-level class ${className} exactly once; found ${String(classBodies)}`,
      };
};

const declaredString = (
  members: string,
  constant: string,
): JadxBridgeSourceRead<string> => {
  const matches = [
    ...members.matchAll(
      new RegExp(
        String.raw`(?:^|[;\s])(?:(?:public|protected|private|static|final)\s+)*String\s+${constant}\s*=\s*"([A-Za-z0-9._-]+)"\s*;`,
        "gu",
      ),
    ),
  ];
  const value = matches.length === 1 ? matches[0]?.[1] : undefined;
  return value === undefined
    ? {
        ok: false,
        error: `The JADX bridge source must declare ${constant} exactly once; found ${String(matches.length)}`,
      }
    : { ok: true, value };
};

export type JadxBridgeSourceRead<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string };

export const parseJadxBridgeIdentity = (
  source: string,
): JadxBridgeSourceRead<JadxBridgeIdentity> => {
  const members = topLevelClassMembers(source, "ReaJadxBridge");
  if (!members.ok) return members;
  const name = declaredString(members.value, "BRIDGE_NAME");
  if (!name.ok) return name;
  const version = declaredString(members.value, "BRIDGE_VERSION");
  if (!version.ok) return version;
  return {
    ok: true,
    value: Object.freeze({ name: name.value, version: version.value }),
  };
};

let bridgeIdentity: JadxBridgeSourceRead<JadxBridgeIdentity> | undefined;

export const jadxBridgeIdentity =
  (): JadxBridgeSourceRead<JadxBridgeIdentity> => {
    bridgeIdentity ??= parseJadxBridgeIdentity(
      readFileSync(JADX_BRIDGE_SOURCE_URL, "utf8"),
    );
    return bridgeIdentity;
  };

export const JADX_PROVIDER_IDENTITY = Object.freeze({
  id: "jadx",
  name: "JADX headless",
  version: JADX_RELEASE.version,
});
