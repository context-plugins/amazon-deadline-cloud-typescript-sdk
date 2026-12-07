import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VCpuCountRange = {
  /** The minimum amount of vCPU. */
  min: number;
  /** The maximum amount of vCPU. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vCpuCountRangeSchema: Schema<VCpuCountRange> = s.object<VCpuCountRange>(
  {
    min: s.int(),
    max: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
