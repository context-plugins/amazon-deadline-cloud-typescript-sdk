import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSystemLocationSchema, type FileSystemLocation } from "./file-system-location.js";
import {
  osFamilyFarmsStorageProfiles20231012RequestSchema,
  type OsFamilyFarmsStorageProfiles20231012Request,
} from "./os-family-farms-storage-profiles20231012-request.js";

export type FarmsStorageProfiles20231012Request = {
  /**
   * The display name of the storage profile. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  displayName: string;
  /** The type of operating system (OS) for the storage profile. */
  osFamily: OsFamilyFarmsStorageProfiles20231012Request;
  /** File system paths to include in the storage profile. */
  fileSystemLocations?: FileSystemLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsStorageProfiles20231012RequestSchema: Schema<FarmsStorageProfiles20231012Request> =
  s.object<FarmsStorageProfiles20231012Request>(
    {
      displayName: s.string(),
      osFamily: osFamilyFarmsStorageProfiles20231012RequestSchema,
      fileSystemLocations: s.optional(s.array(s.lazy(() => fileSystemLocationSchema))),
    },
    { additionalProperties: s.json() },
  );
