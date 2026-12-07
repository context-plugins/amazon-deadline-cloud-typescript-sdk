import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Stats = {
  /** The minimum of the usage statistics. */
  min?: number;
  /** The maximum among the usage statistics. */
  max?: number;
  /** The average of the usage statistics. */
  avg?: number;
  /** The sum of the usage statistics. */
  sum?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsSchema: Schema<Stats> = s.object<Stats>(
  {
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    avg: s.optional(s.float64()),
    sum: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
