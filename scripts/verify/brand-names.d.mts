import type { Brand } from "../lib/brand.mjs";

export interface BrandNameException {
  readonly rule: "all" | "new-name" | "old-name" | "old-identifier" | "phrase";
  readonly path: string;
  readonly reason: string;
  readonly text?: string;
  readonly equals?: string;
  readonly region?: { readonly start: string; readonly end: string };
  readonly matches: (file: string) => boolean;
  used: boolean;
}

export interface BrandNameFinding {
  readonly rule: "new-name" | "old-name" | "old-identifier" | "phrase";
  readonly file: string;
  readonly line: number;
  readonly detail: string;
}

export interface BrandNameResult {
  readonly findings: readonly BrandNameFinding[];
  readonly unused: readonly {
    readonly path: string;
    readonly text: string;
    readonly rule: string;
    readonly remaining: readonly {
      readonly file: string;
      readonly line: number;
      readonly text: string;
    }[];
  }[];
}

export function parseExceptions(
  raw: unknown,
  brand: Brand,
): BrandNameException[];

export function brandNameFindings(input: {
  readonly files: readonly string[];
  readonly read: (file: string) => Buffer | undefined;
  readonly brand: Brand;
  readonly exceptions: BrandNameException[];
}): BrandNameResult;

export function formatBrandNameReport(result: BrandNameResult): string;
