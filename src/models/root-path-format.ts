import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the root path. */
export const RootPathFormat = {
  Windows: "windows",
  Posix: "posix",
} as const;
export type RootPathFormat = (typeof RootPathFormat)[keyof typeof RootPathFormat] | (string & {});

export const rootPathFormatSchema: EnumSchema<RootPathFormat> = s.enumOf<RootPathFormat>(RootPathFormat);
