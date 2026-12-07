import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStepDependencySchema, type StatusStepDependency } from "./status-step-dependency.js";

export type StepDependency = {
  /** The step ID. */
  stepId: string;
  /** The step dependency status. */
  status: StatusStepDependency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepDependencySchema: Schema<StepDependency> = s.object<StepDependency>(
  {
    stepId: s.string(),
    status: statusStepDependencySchema,
  },
  { additionalProperties: s.json() },
);
