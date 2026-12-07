import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentDetailsIdentifiers = {
  /** The job ID. */
  jobId: string;
  /** The environment ID. */
  environmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentDetailsIdentifiersSchema: Schema<EnvironmentDetailsIdentifiers> =
  s.object<EnvironmentDetailsIdentifiers>(
    {
      jobId: s.string(),
      environmentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
