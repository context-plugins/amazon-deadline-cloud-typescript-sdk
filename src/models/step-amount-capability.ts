import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepAmountCapability = {
  /** The name of the step. */
  name: string;
  /** The minimum amount. */
  min?: number;
  /** The maximum amount. */
  max?: number;
  /** The amount value. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepAmountCapabilitySchema: Schema<StepAmountCapability> = s.object<StepAmountCapability>(
  {
    name: s.string(),
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
