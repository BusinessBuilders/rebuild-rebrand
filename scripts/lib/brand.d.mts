export interface Brand {
  readonly fullName: string;
  readonly shortName: string;
  readonly technicalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly registryDescription: string;
  readonly pluginDescription: string;
  readonly shortDescription: string;
  readonly keywords: readonly string[];
  readonly pluginKeywords: readonly string[];
  readonly defaultPrompts: readonly string[];
  readonly npmName: string;
  readonly cliCommand: string;
  readonly cliAliases: readonly string[];
  readonly mcpServerKey: string;
  readonly mcpRegistryName: string;
  readonly skillName: string;
  readonly pluginName: string;
  readonly pluginIcon: string;
  readonly publisherName: string;
  readonly publisherUrl: string;
  readonly repositoryUrl: string;
  readonly homepageUrl: string;
  readonly issuesUrl: string;
  readonly websiteUrl: string;
  readonly colors: {
    readonly primary: string;
    readonly secondary: string;
    readonly accent: string;
    readonly text: string;
  };
  readonly upstream: {
    readonly name: string;
    readonly repository: string;
    readonly license: string;
    readonly copyright: string;
    readonly baseCommit: string;
    readonly baseVersion: string;
    readonly identifiers: readonly string[];
  };
  readonly compatibility: {
    readonly configFileName: string;
    readonly environmentPrefix: string;
    readonly formerShortNames: readonly string[];
  };
  readonly repositorySlug: string;
  readonly repositoryOwner: string;
}

export const BRAND_FILE: string;

export function parseBrand(raw: unknown): Brand;

export function readBrand(): Brand;

export function escapeRegExp(text: string): string;

export function formatBrand(brand: Brand, template: string): string;
