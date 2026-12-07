import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The step dependency status. */
export const StatusStepDependency = {
  Resolved: "RESOLVED",
  Unresolved: "UNRESOLVED",
} as const;
export type StatusStepDependency =
  | (typeof StatusStepDependency)[keyof typeof StatusStepDependency]
  | (string & {});

export const statusStepDependencySchema: EnumSchema<StatusStepDependency> =
  s.enumOf<StatusStepDependency>(StatusStepDependency);
