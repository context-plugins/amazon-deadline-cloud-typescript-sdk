import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type EnvironmentDetailsError = {
  /** The job ID. */
  jobId: string;
  /** The environment ID. */
  environmentId: string;
  /** The error code. */
  code: Code;
  /** The error message detailing the error's cause. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentDetailsErrorSchema: Schema<EnvironmentDetailsError> =
  s.object<EnvironmentDetailsError>(
    {
      jobId: s.string(),
      environmentId: s.string(),
      code: codeSchema,
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
