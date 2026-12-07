import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to update the worker to. */
export const DesiredWorkerStatus = {
  Stopped: "STOPPED",
} as const;
export type DesiredWorkerStatus =
  | (typeof DesiredWorkerStatus)[keyof typeof DesiredWorkerStatus]
  | (string & {});

export const desiredWorkerStatusSchema: EnumSchema<DesiredWorkerStatus> =
  s.enumOf<DesiredWorkerStatus>(DesiredWorkerStatus);
