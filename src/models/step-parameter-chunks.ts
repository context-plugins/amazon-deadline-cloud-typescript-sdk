import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rangeConstraintSchema, type RangeConstraint } from "./range-constraint.js";

export type StepParameterChunks = {
  /** The number of tasks to combine into a single chunk by default. */
  defaultTaskCount: number;
  /** The number of seconds to aim for when forming chunks. */
  targetRuntimeSeconds?: number;
  /** Specifies whether the chunked ranges must be contiguous or can have gaps between them. */
  rangeConstraint: RangeConstraint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepParameterChunksSchema: Schema<StepParameterChunks> = s.object<StepParameterChunks>(
  {
    defaultTaskCount: s.int(),
    targetRuntimeSeconds: s.optional(s.int()),
    rangeConstraint: rangeConstraintSchema,
  },
  { additionalProperties: s.json() },
);
