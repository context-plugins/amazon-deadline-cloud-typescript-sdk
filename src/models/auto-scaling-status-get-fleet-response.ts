import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Auto Scaling status of the fleet. Either GROWING, STEADY, or SHRINKING. */
export const AutoScalingStatusGetFleetResponse = {
  Growing: "GROWING",
  Steady: "STEADY",
  Shrinking: "SHRINKING",
} as const;
export type AutoScalingStatusGetFleetResponse =
  | (typeof AutoScalingStatusGetFleetResponse)[keyof typeof AutoScalingStatusGetFleetResponse]
  | (string & {});

export const autoScalingStatusGetFleetResponseSchema: EnumSchema<AutoScalingStatusGetFleetResponse> =
  s.enumOf<AutoScalingStatusGetFleetResponse>(AutoScalingStatusGetFleetResponse);
