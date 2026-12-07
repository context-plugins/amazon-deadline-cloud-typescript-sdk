import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSystemLocationSchema, type FileSystemLocation } from "./file-system-location.js";
import {
  osFamilyGetStorageProfileResponseSchema,
  type OsFamilyGetStorageProfileResponse,
} from "./os-family-get-storage-profile-response.js";

export type GetStorageProfileResponse = {
  /** The storage profile ID. */
  storageProfileId: string;
  /**
   * The display name of the storage profile. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  displayName: string;
  /** The operating system (OS) for the storage profile. */
  osFamily: OsFamilyGetStorageProfileResponse;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** The location of the files for the storage profile. */
  fileSystemLocations?: FileSystemLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStorageProfileResponseSchema: Schema<GetStorageProfileResponse> =
  s.object<GetStorageProfileResponse>(
    {
      storageProfileId: s.string(),
      displayName: s.string(),
      osFamily: osFamilyGetStorageProfileResponseSchema,
      createdAt: s.dateTime(),
      createdBy: s.string(),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
      fileSystemLocations: s.optional(s.array(s.lazy(() => fileSystemLocationSchema))),
    },
    { additionalProperties: s.json() },
  );
