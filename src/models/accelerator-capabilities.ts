import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceleratorCountRangeSchema, type AcceleratorCountRange } from "./accelerator-count-range.js";
import { acceleratorSelectionSchema, type AcceleratorSelection } from "./accelerator-selection.js";

export type AcceleratorCapabilities = {
  /**
   * A list of accelerator capabilities requested for this fleet. Only Amazon Elastic Compute Cloud
   * instances that provide these capabilities will be used. For example, if you specify both L4 and
   * T4 chips, Amazon Web Services Deadline Cloud will use Amazon EC2 instances that have either the
   * L4 or the T4 chip installed. You must specify at least one accelerator selection. You cannot
   * specify the same accelerator name multiple times in the selections list. All accelerators in
   * the selections must use the same runtime version.
   */
  selections: AcceleratorSelection[];
  count?: AcceleratorCountRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorCapabilitiesSchema: Schema<AcceleratorCapabilities> =
  s.object<AcceleratorCapabilities>(
    {
      selections: s.array(s.lazy(() => acceleratorSelectionSchema)),
      count: s.optional(s.lazy(() => acceleratorCountRangeSchema)),
    },
    { additionalProperties: s.json() },
  );
