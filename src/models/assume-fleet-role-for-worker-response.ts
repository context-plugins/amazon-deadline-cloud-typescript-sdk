import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsCredentialsSchema, type AwsCredentials } from "./aws-credentials.js";

export type AssumeFleetRoleForWorkerResponse = {
  credentials: AwsCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeFleetRoleForWorkerResponseSchema: Schema<AssumeFleetRoleForWorkerResponse> =
  s.object<AssumeFleetRoleForWorkerResponse>(
    {
      credentials: awsCredentialsSchema,
    },
    { additionalProperties: s.json() },
  );
