import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const BRAND_FILE = join(root, "brand/brand.json");

const fail = (message) => {
  throw new Error(`brand/brand.json is invalid: ${message}`);
};

const text = (value, path) => {
  if (typeof value !== "string" || value.trim().length === 0)
    fail(`${path} must be a non-empty string`);
  return value;
};

const texts = (value, path) => {
  if (!Array.isArray(value) || value.length === 0)
    fail(`${path} must be a non-empty array of strings`);
  return value.map((item, index) => text(item, `${path}[${String(index)}]`));
};

const npmSafe = (value, path) => {
  if (!/^[a-z0-9][a-z0-9-]*$/u.test(value))
    fail(`${path} must use lowercase letters, digits and hyphens only`);
  return value;
};

const url = (value, path) => {
  if (!/^https:\/\/\S+$/u.test(text(value, path)))
    fail(`${path} must be an https URL`);
  return value.replace(/\/+$/u, "");
};

const displayName = (value, path) => {
  if (/["$`\\\r\n]/u.test(text(value, path)))
    fail(`${path} must not contain ", $, \`, \\ or a line break`);
  return value;
};

const REGISTRY_DESCRIPTION_LIMIT = 100;

const registryDescription = (value, path) => {
  if (text(value, path).length > REGISTRY_DESCRIPTION_LIMIT)
    fail(
      `${path} must be at most ${String(REGISTRY_DESCRIPTION_LIMIT)} characters for the MCP Registry`,
    );
  return value;
};

const color = (value, path) => {
  if (!/^#[0-9A-Fa-f]{6}$/u.test(text(value, path)))
    fail(`${path} must be a #RRGGBB color`);
  return value.toUpperCase();
};

export const parseBrand = (raw) => {
  const name = raw.name ?? fail("name is missing");
  const pkg = raw.package ?? fail("package is missing");
  const links = raw.links ?? fail("links is missing");
  const colors = raw.colors ?? fail("colors is missing");
  const upstream = raw.upstream ?? fail("upstream is missing");
  const compatibility = raw.compatibility ?? fail("compatibility is missing");
  const publisher = raw.publisher ?? fail("publisher is missing");
  const brand = {
    fullName: displayName(name.full, "name.full"),
    shortName: displayName(name.short, "name.short"),
    technicalName: npmSafe(
      text(name.technical, "name.technical"),
      "name.technical",
    ),
    tagline: text(raw.tagline, "tagline"),
    description: text(raw.description, "description"),
    registryDescription: registryDescription(
      raw.registryDescription,
      "registryDescription",
    ),
    pluginDescription: text(raw.pluginDescription, "pluginDescription"),
    shortDescription: text(raw.shortDescription, "shortDescription"),
    keywords: texts(raw.keywords, "keywords"),
    pluginKeywords: texts(raw.pluginKeywords, "pluginKeywords"),
    defaultPrompts: texts(raw.defaultPrompts, "defaultPrompts"),
    npmName: npmSafe(text(pkg.npmName, "package.npmName"), "package.npmName"),
    cliCommand: npmSafe(
      text(pkg.cliCommand, "package.cliCommand"),
      "package.cliCommand",
    ),
    cliAliases: (pkg.cliAliases ?? []).map((alias, index) =>
      npmSafe(
        text(alias, `package.cliAliases[${String(index)}]`),
        `package.cliAliases[${String(index)}]`,
      ),
    ),
    mcpServerKey: npmSafe(
      text(pkg.mcpServerKey, "package.mcpServerKey"),
      "package.mcpServerKey",
    ),
    mcpRegistryName: text(pkg.mcpRegistryName, "package.mcpRegistryName"),
    skillName: npmSafe(
      text(pkg.skillName, "package.skillName"),
      "package.skillName",
    ),
    pluginName: npmSafe(
      text(pkg.pluginName, "package.pluginName"),
      "package.pluginName",
    ),
    pluginIcon: text(pkg.pluginIcon, "package.pluginIcon"),
    publisherName: text(publisher.name, "publisher.name"),
    publisherUrl: url(publisher.url, "publisher.url"),
    repositoryUrl: url(links.repository, "links.repository"),
    homepageUrl: url(links.homepage, "links.homepage"),
    issuesUrl: url(links.issues, "links.issues"),
    websiteUrl: url(links.website, "links.website"),
    colors: {
      primary: color(colors.primary, "colors.primary"),
      secondary: color(colors.secondary, "colors.secondary"),
      accent: color(colors.accent, "colors.accent"),
      text: color(colors.text, "colors.text"),
    },
    upstream: {
      name: text(upstream.name, "upstream.name"),
      repository: url(upstream.repository, "upstream.repository"),
      license: text(upstream.license, "upstream.license"),
      copyright: text(upstream.copyright, "upstream.copyright"),
      baseCommit: text(upstream.baseCommit, "upstream.baseCommit"),
      baseVersion: text(upstream.baseVersion, "upstream.baseVersion"),
      identifiers: texts(upstream.identifiers, "upstream.identifiers"),
    },
    compatibility: {
      configFileName: text(
        compatibility.configFileName,
        "compatibility.configFileName",
      ),
      environmentPrefix: text(
        compatibility.environmentPrefix,
        "compatibility.environmentPrefix",
      ),
      formerShortNames: (compatibility.formerShortNames ?? []).map(
        (former, index) =>
          text(former, `compatibility.formerShortNames[${String(index)}]`),
      ),
    },
  };
  if (brand.compatibility.formerShortNames.includes(brand.shortName))
    fail("compatibility.formerShortNames must not repeat name.short");
  if (
    new Set(brand.compatibility.formerShortNames).size !==
    brand.compatibility.formerShortNames.length
  )
    fail("compatibility.formerShortNames must not repeat a name");
  if (brand.cliAliases.includes(brand.cliCommand))
    fail("package.cliAliases must not repeat package.cliCommand");
  if (new Set(brand.cliAliases).size !== brand.cliAliases.length)
    fail("package.cliAliases must not repeat an alias");
  const repository = /^https:\/\/github\.com\/([^/]+)\/([^/]+)$/u.exec(
    brand.repositoryUrl,
  );
  if (repository === null)
    fail("links.repository must be a https://github.com/OWNER/REPO URL");
  brand.repositorySlug = `${repository[1]}/${repository[2]}`;
  brand.repositoryOwner = repository[1];
  return Object.freeze(brand);
};

export const readBrand = () =>
  parseBrand(JSON.parse(readFileSync(BRAND_FILE, "utf8")));

export const escapeRegExp = (text) =>
  text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");

export const formatBrand = (brand, template) =>
  template
    .replaceAll("{full}", brand.fullName)
    .replaceAll("{short}", brand.shortName)
    .replaceAll("{technical}", brand.technicalName);
