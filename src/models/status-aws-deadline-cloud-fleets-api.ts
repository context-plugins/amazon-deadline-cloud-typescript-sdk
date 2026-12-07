import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the fleet. */
export const StatusAwsDeadlineCloudFleetsApi = {
  Active: "ACTIVE",
  CreateInProgress: "CREATE_IN_PROGRESS",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Suspended: "SUSPENDED",
} as const;
export type StatusAwsDeadlineCloudFleetsApi =
  | (typeof StatusAwsDeadlineCloudFleetsApi)[keyof typeof StatusAwsDeadlineCloudFleetsApi]
  | (string & {});

export const statusAwsDeadlineCloudFleetsApiSchema: EnumSchema<StatusAwsDeadlineCloudFleetsApi> =
  s.enumOf<StatusAwsDeadlineCloudFleetsApi>(StatusAwsDeadlineCloudFleetsApi);
