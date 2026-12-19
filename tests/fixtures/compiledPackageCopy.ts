import { cp, mkdir, readFile, symlink } from "node:fs/promises";
import { join, resolve } from "node:path";

import { createTestTempDirectory } from "./temporaryDirectory.js";

export const copyCompiledPackage = async (prefix: string): Promise<string> => {
  const directory = await createTestTempDirectory(prefix);
  await cp(resolve("dist"), join(directory, "dist"), { recursive: true });
  await mkdir(join(directory, "scripts/lib"), { recursive: true });
  await mkdir(join(directory, "brand"));
  await cp(resolve("scripts/rea.mjs"), join(directory, "scripts/rea.mjs"));
  const manifest = JSON.parse(await readFile("package.json", "utf8")) as {
    files: string[];
  };
  for (const path of manifest.files.filter(
    (file) => file.startsWith("scripts/lib/") || file.startsWith("brand/"),
  ))
    await cp(resolve(path), join(directory, path));
  await cp(resolve("package.json"), join(directory, "package.json"));
  await symlink(
    resolve("node_modules"),
    join(directory, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  return directory;
};
