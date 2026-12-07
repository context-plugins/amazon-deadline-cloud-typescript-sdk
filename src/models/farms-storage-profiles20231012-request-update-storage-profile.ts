import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSystemLocationSchema, type FileSystemLocation } from "./file-system-location.js";
import {
  osFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfileSchema,
  type OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile,
} from "./os-family-farms-storage-profiles20231012-request-update-storage-profile.js";

export type FarmsStorageProfiles20231012RequestUpdateStorageProfile = {
  /**
   * The display name of the storage profile to update. This field can store any content. Escape or
   * encode this content before displaying it on a webpage or any other system that might interpret
   * the content of this field.
   */
  displayName?: string;
  /** The OS system to update. */
  osFamily?: OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile;
  /** The file system location names to add. */
  fileSystemLocationsToAdd?: FileSystemLocation[];
  /** The file system location names to remove. */
  fileSystemLocationsToRemove?: FileSystemLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsStorageProfiles20231012RequestUpdateStorageProfileSchema: Schema<FarmsStorageProfiles20231012RequestUpdateStorageProfile> =
  s.object<FarmsStorageProfiles20231012RequestUpdateStorageProfile>(
    {
      displayName: s.optional(s.string()),
      osFamily: s.optional(
        s.lazy(() => osFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfileSchema),
      ),
      fileSystemLocationsToAdd: s.optional(s.array(s.lazy(() => fileSystemLocationSchema))),
      fileSystemLocationsToRemove: s.optional(s.array(s.lazy(() => fileSystemLocationSchema))),
    },
    { additionalProperties: s.json() },
  );
