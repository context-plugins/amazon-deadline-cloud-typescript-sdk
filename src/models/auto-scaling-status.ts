import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Auto Scaling status of a fleet. */
export const AutoScalingStatus = {
  Growing: "GROWING",
  Steady: "STEADY",
  Shrinking: "SHRINKING",
} as const;
export type AutoScalingStatus = (typeof AutoScalingStatus)[keyof typeof AutoScalingStatus] | (string & {});

export const autoScalingStatusSchema: EnumSchema<AutoScalingStatus> =
  s.enumOf<AutoScalingStatus>(AutoScalingStatus);
