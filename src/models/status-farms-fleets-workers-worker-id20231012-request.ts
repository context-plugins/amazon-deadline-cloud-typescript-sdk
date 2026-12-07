import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The worker status to update. */
export const StatusFarmsFleetsWorkersWorkerId20231012Request = {
  Started: "STARTED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusFarmsFleetsWorkersWorkerId20231012Request =
  | (typeof StatusFarmsFleetsWorkersWorkerId20231012Request)[keyof typeof StatusFarmsFleetsWorkersWorkerId20231012Request]
  | (string & {});

export const statusFarmsFleetsWorkersWorkerId20231012RequestSchema: EnumSchema<StatusFarmsFleetsWorkersWorkerId20231012Request> =
  s.enumOf<StatusFarmsFleetsWorkersWorkerId20231012Request>(StatusFarmsFleetsWorkersWorkerId20231012Request);
