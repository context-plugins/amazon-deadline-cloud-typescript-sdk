import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type StepDetailsError = {
  /** The job ID. */
  jobId: string;
  /** The step ID. */
  stepId: string;
  /** The error code. */
  code: Code;
  /** The error message detailing the error's cause. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepDetailsErrorSchema: Schema<StepDetailsError> = s.object<StepDetailsError>(
  {
    jobId: s.string(),
    stepId: s.string(),
    code: codeSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
