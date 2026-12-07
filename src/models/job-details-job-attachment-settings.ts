import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobDetailsJobAttachmentSettings = {
  /** The Amazon S3 bucket name. */
  s3BucketName: string;
  /** The root prefix. */
  rootPrefix: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDetailsJobAttachmentSettingsSchema: Schema<JobDetailsJobAttachmentSettings> =
  s.object<JobDetailsJobAttachmentSettings>(
    {
      s3BucketName: s.string(),
      rootPrefix: s.string(),
    },
    { additionalProperties: s.json() },
  );
