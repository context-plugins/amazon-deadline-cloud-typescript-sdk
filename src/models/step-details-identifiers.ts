import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepDetailsIdentifiers = {
  /** The job ID. */
  jobId: string;
  /** The step ID. */
  stepId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepDetailsIdentifiersSchema: Schema<StepDetailsIdentifiers> = s.object<StepDetailsIdentifiers>(
  {
    jobId: s.string(),
    stepId: s.string(),
  },
  { additionalProperties: s.json() },
);
