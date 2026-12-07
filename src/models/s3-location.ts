import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** The name of the Amazon S3 bucket. */
  bucketName: string;
  /** The Amazon S3 object key that uniquely identifies the Amazon S3 bucket. */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucketName: s.string(),
    key: s.string(),
  },
  { additionalProperties: s.json() },
);
