import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the worker search. */
export const StatusAwsDeadlineCloudSearchApi = {
  Created: "CREATED",
  Started: "STARTED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  NotResponding: "NOT_RESPONDING",
  NotCompatible: "NOT_COMPATIBLE",
  Running: "RUNNING",
  Idle: "IDLE",
} as const;
export type StatusAwsDeadlineCloudSearchApi =
  | (typeof StatusAwsDeadlineCloudSearchApi)[keyof typeof StatusAwsDeadlineCloudSearchApi]
  | (string & {});

export const statusAwsDeadlineCloudSearchApiSchema: EnumSchema<StatusAwsDeadlineCloudSearchApi> =
  s.enumOf<StatusAwsDeadlineCloudSearchApi>(StatusAwsDeadlineCloudSearchApi);
