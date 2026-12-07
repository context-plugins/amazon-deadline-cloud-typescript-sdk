import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsCredentials = {
  /** The IAM access key ID. */
  accessKeyId: string;
  /** The IAM secret access key. */
  secretAccessKey: string;
  /** The IAM session token */
  sessionToken: string;
  /** The expiration date and time of the IAM credentials. */
  expiration: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsCredentialsSchema: Schema<AwsCredentials> = s.object<AwsCredentials>(
  {
    accessKeyId: s.string(),
    secretAccessKey: s.string(),
    sessionToken: s.string(),
    expiration: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
