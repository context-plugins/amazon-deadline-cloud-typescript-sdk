import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system of the storage profile in the queue. */
export const OsFamilyAwsDeadlineCloudStorageProfilesApi = {
  Windows: "WINDOWS",
  Linux: "LINUX",
  Macos: "MACOS",
} as const;
export type OsFamilyAwsDeadlineCloudStorageProfilesApi =
  | (typeof OsFamilyAwsDeadlineCloudStorageProfilesApi)[keyof typeof OsFamilyAwsDeadlineCloudStorageProfilesApi]
  | (string & {});

export const osFamilyAwsDeadlineCloudStorageProfilesApiSchema: EnumSchema<OsFamilyAwsDeadlineCloudStorageProfilesApi> =
  s.enumOf<OsFamilyAwsDeadlineCloudStorageProfilesApi>(OsFamilyAwsDeadlineCloudStorageProfilesApi);
