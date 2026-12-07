import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceleratorTotalMemoryMiBRange = {
  /** The minimum amount of memory to use for the accelerator, measured in MiB. */
  min: number;
  /** The maximum amount of memory to use for the accelerator, measured in MiB. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorTotalMemoryMiBRangeSchema: Schema<AcceleratorTotalMemoryMiBRange> =
  s.object<AcceleratorTotalMemoryMiBRange>(
    {
      min: s.int(),
      max: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
