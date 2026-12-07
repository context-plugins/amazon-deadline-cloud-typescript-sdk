import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system (OS) family. */
export const OsFamily = {
  Windows: "WINDOWS",
  Linux: "LINUX",
  Macos: "MACOS",
} as const;
export type OsFamily = (typeof OsFamily)[keyof typeof OsFamily] | (string & {});

export const osFamilySchema: EnumSchema<OsFamily> = s.enumOf<OsFamily>(OsFamily);
