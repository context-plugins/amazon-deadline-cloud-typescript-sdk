import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSystemSchema, type FileSystem } from "./file-system.js";
import { manifestPropertiesSchema, type ManifestProperties } from "./manifest-properties.js";

export type Attachments = {
  /** The manifest properties for the attachments. */
  manifests: ManifestProperties[];
  /** The file system location for the attachments. */
  fileSystem?: FileSystem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentsSchema: Schema<Attachments> = s.object<Attachments>(
  {
    manifests: s.array(s.lazy(() => manifestPropertiesSchema)),
    fileSystem: s.optional(s.lazy(() => fileSystemSchema)),
  },
  { additionalProperties: s.json() },
);
