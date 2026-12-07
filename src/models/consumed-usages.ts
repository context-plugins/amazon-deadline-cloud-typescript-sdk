import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConsumedUsages = {
  /** The amount of the budget consumed. */
  approximateDollarUsage: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consumedUsagesSchema: Schema<ConsumedUsages> = s.object<ConsumedUsages>(
  {
    approximateDollarUsage: s.float64(),
  },
  { additionalProperties: s.json() },
);
