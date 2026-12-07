import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceleratorCountRange = {
  /** The minimum number of GPU accelerators in the worker host. */
  min: number;
  /** The maximum number of GPU accelerators in the worker host. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorCountRangeSchema: Schema<AcceleratorCountRange> = s.object<AcceleratorCountRange>(
  {
    min: s.int(),
    max: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
