import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsCredentialsSchema, type AwsCredentials } from "./aws-credentials.js";

export type AssumeQueueRoleForUserResponse = {
  credentials: AwsCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeQueueRoleForUserResponseSchema: Schema<AssumeQueueRoleForUserResponse> =
  s.object<AssumeQueueRoleForUserResponse>(
    {
      credentials: awsCredentialsSchema,
    },
    { additionalProperties: s.json() },
  );
