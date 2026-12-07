import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rootPathFormatSchema, type RootPathFormat } from "./root-path-format.js";

export type ManifestProperties = {
  /** The file system location name. */
  fileSystemLocationName?: string;
  /** The file's root path. */
  rootPath: string;
  /** The format of the root path. */
  rootPathFormat: RootPathFormat;
  /** The file path relative to the directory. */
  outputRelativeDirectories?: string[];
  /** The file path. */
  inputManifestPath?: string;
  /** The hash value of the file. */
  inputManifestHash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const manifestPropertiesSchema: Schema<ManifestProperties> = s.object<ManifestProperties>(
  {
    fileSystemLocationName: s.optional(s.string()),
    rootPath: s.string(),
    rootPathFormat: rootPathFormatSchema,
    outputRelativeDirectories: s.optional(s.array(s.string())),
    inputManifestPath: s.optional(s.string()),
    inputManifestHash: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
