import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsDeadlineCloudStorageProfilesApiSchema,
  type TypeAwsDeadlineCloudStorageProfilesApi,
} from "./type-aws-deadline-cloud-storage-profiles-api.js";

export type FileSystemLocation = {
  /** The location name. */
  name: string;
  /** The file path. */
  path: string;
  /** The type of file. */
  type: TypeAwsDeadlineCloudStorageProfilesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemLocationSchema: Schema<FileSystemLocation> = s.object<FileSystemLocation>(
  {
    name: s.string(),
    path: s.string(),
    type: typeAwsDeadlineCloudStorageProfilesApiSchema,
  },
  { additionalProperties: s.json() },
);
