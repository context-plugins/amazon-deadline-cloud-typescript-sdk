import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryMiBRange = {
  /** The minimum amount of memory (in MiB). */
  min: number;
  /** The maximum amount of memory (in MiB). */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryMiBRangeSchema: Schema<MemoryMiBRange> = s.object<MemoryMiBRange>(
  {
    min: s.int(),
    max: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
