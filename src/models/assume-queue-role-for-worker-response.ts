import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsCredentialsSchema, type AwsCredentials } from "./aws-credentials.js";

export type AssumeQueueRoleForWorkerResponse = {
  credentials?: AwsCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeQueueRoleForWorkerResponseSchema: Schema<AssumeQueueRoleForWorkerResponse> =
  s.object<AssumeQueueRoleForWorkerResponse>(
    {
      credentials: s.optional(s.lazy(() => awsCredentialsSchema)),
    },
    { additionalProperties: s.json() },
  );
