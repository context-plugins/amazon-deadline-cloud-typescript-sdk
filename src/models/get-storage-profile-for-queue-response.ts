import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSystemLocationSchema, type FileSystemLocation } from "./file-system-location.js";
import {
  osFamilyAwsDeadlineCloudStorageProfilesApiSchema,
  type OsFamilyAwsDeadlineCloudStorageProfilesApi,
} from "./os-family-aws-deadline-cloud-storage-profiles-api.js";

export type GetStorageProfileForQueueResponse = {
  /** The storage profile ID. */
  storageProfileId: string;
  /**
   * The display name of the storage profile connected to a queue. This field can store any content.
   * Escape or encode this content before displaying it on a webpage or any other system that might
   * interpret the content of this field.
   */
  displayName: string;
  /** The operating system of the storage profile in the queue. */
  osFamily: OsFamilyAwsDeadlineCloudStorageProfilesApi;
  /** The location of the files for the storage profile within the queue. */
  fileSystemLocations?: FileSystemLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStorageProfileForQueueResponseSchema: Schema<GetStorageProfileForQueueResponse> =
  s.object<GetStorageProfileForQueueResponse>(
    {
      storageProfileId: s.string(),
      displayName: s.string(),
      osFamily: osFamilyAwsDeadlineCloudStorageProfilesApiSchema,
      fileSystemLocations: s.optional(s.array(s.lazy(() => fileSystemLocationSchema))),
    },
    { additionalProperties: s.json() },
  );
