import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system (OS) family. */
export const OsFamilyStorageProfileSummary = {
  Windows: "WINDOWS",
  Linux: "LINUX",
  Macos: "MACOS",
} as const;
export type OsFamilyStorageProfileSummary =
  | (typeof OsFamilyStorageProfileSummary)[keyof typeof OsFamilyStorageProfileSummary]
  | (string & {});

export const osFamilyStorageProfileSummarySchema: EnumSchema<OsFamilyStorageProfileSummary> =
  s.enumOf<OsFamilyStorageProfileSummary>(OsFamilyStorageProfileSummary);
