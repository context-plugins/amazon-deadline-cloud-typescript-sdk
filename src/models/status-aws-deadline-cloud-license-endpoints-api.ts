import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the license endpoint. */
export const StatusAwsDeadlineCloudLicenseEndpointsApi = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Ready: "READY",
  NotReady: "NOT_READY",
} as const;
export type StatusAwsDeadlineCloudLicenseEndpointsApi =
  | (typeof StatusAwsDeadlineCloudLicenseEndpointsApi)[keyof typeof StatusAwsDeadlineCloudLicenseEndpointsApi]
  | (string & {});

export const statusAwsDeadlineCloudLicenseEndpointsApiSchema: EnumSchema<StatusAwsDeadlineCloudLicenseEndpointsApi> =
  s.enumOf<StatusAwsDeadlineCloudLicenseEndpointsApi>(StatusAwsDeadlineCloudLicenseEndpointsApi);
