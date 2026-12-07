import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file system location for the attachments. */
export const FileSystem = {
  Copied: "COPIED",
  Virtual: "VIRTUAL",
} as const;
export type FileSystem = (typeof FileSystem)[keyof typeof FileSystem] | (string & {});

export const fileSystemSchema: EnumSchema<FileSystem> = s.enumOf<FileSystem>(FileSystem);
