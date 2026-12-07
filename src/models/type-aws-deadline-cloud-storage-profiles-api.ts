import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of file. */
export const TypeAwsDeadlineCloudStorageProfilesApi = {
  Shared: "SHARED",
  Local: "LOCAL",
} as const;
export type TypeAwsDeadlineCloudStorageProfilesApi =
  | (typeof TypeAwsDeadlineCloudStorageProfilesApi)[keyof typeof TypeAwsDeadlineCloudStorageProfilesApi]
  | (string & {});

export const typeAwsDeadlineCloudStorageProfilesApiSchema: EnumSchema<TypeAwsDeadlineCloudStorageProfilesApi> =
  s.enumOf<TypeAwsDeadlineCloudStorageProfilesApi>(TypeAwsDeadlineCloudStorageProfilesApi);
