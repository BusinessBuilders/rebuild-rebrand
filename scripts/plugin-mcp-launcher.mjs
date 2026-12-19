#!/usr/bin/env node

import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const [version, ...extra] = process.argv.slice(2);
let product = "This";
try {
  const bundledPackage = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  if (typeof bundledPackage.name === "string") product = bundledPackage.name;
  let brand;
  try {
    brand = (await import("./lib/brand.mjs")).readBrand();
  } catch (cause) {
    throw new Error(
      `cannot read its brand file (${cause.message}); reinstall the plugin`,
      { cause },
    );
  }
  product = brand.shortName;
  if (
    extra.length !== 0 ||
    !/^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$/u.test(version ?? "")
  )
    throw new Error(`requires one exact ${brand.npmName}@VERSION pin`);

  if (
    bundledPackage.name !== brand.npmName ||
    bundledPackage.version !== version
  )
    throw new Error(
      `version pin does not match its installed ${brand.npmName} package; reinstall the plugin`,
    );

  await access(new URL("../dist/mcp/main.js", import.meta.url)).catch(
    (cause) => {
      if (cause?.code !== "ENOENT") throw cause;
      throw new Error(
        "runtime is missing; reinstall the plugin, or run npm ci && npm run build:cached in a source checkout",
        { cause },
      );
    },
  );
} catch (cause) {
  process.stderr.write(`${product} plugin ${cause.message}.\n`);
  process.exitCode = 1;
}

if (process.exitCode !== 1) {
  process.argv = [
    process.execPath,
    fileURLToPath(new URL("./rea.mjs", import.meta.url)),
    "mcp",
  ];
  await import("./rea.mjs");
}
