import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source path format. */
export const SourcePathFormat = {
  Windows: "windows",
  Posix: "posix",
} as const;
export type SourcePathFormat = (typeof SourcePathFormat)[keyof typeof SourcePathFormat] | (string & {});

export const sourcePathFormatSchema: EnumSchema<SourcePathFormat> =
  s.enumOf<SourcePathFormat>(SourcePathFormat);
