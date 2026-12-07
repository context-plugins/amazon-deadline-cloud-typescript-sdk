import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the chunked ranges must be contiguous or can have gaps between them. */
export const RangeConstraint = {
  Contiguous: "CONTIGUOUS",
  Noncontiguous: "NONCONTIGUOUS",
} as const;
export type RangeConstraint = (typeof RangeConstraint)[keyof typeof RangeConstraint] | (string & {});

export const rangeConstraintSchema: EnumSchema<RangeConstraint> = s.enumOf<RangeConstraint>(RangeConstraint);
