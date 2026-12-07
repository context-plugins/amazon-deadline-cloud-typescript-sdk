import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target life cycle status for the session. */
export const TargetLifecycleStatus = {
  Ended: "ENDED",
} as const;
export type TargetLifecycleStatus =
  | (typeof TargetLifecycleStatus)[keyof typeof TargetLifecycleStatus]
  | (string & {});

export const targetLifecycleStatusSchema: EnumSchema<TargetLifecycleStatus> =
  s.enumOf<TargetLifecycleStatus>(TargetLifecycleStatus);
