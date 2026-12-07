import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status to update the job's tasks to. */
export const TargetTaskRunStatusVariantDhwgbs = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatusVariantDhwgbs =
  | (typeof TargetTaskRunStatusVariantDhwgbs)[keyof typeof TargetTaskRunStatusVariantDhwgbs]
  | (string & {});

export const targetTaskRunStatusVariantDhwgbsSchema: EnumSchema<TargetTaskRunStatusVariantDhwgbs> =
  s.enumOf<TargetTaskRunStatusVariantDhwgbs>(TargetTaskRunStatusVariantDhwgbs);
