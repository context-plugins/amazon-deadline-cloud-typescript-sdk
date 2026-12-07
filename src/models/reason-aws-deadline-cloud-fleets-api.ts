import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A description of the error. */
export const ReasonAwsDeadlineCloudFleetsApi = {
  ConflictException: "CONFLICT_EXCEPTION",
  ConcurrentModification: "CONCURRENT_MODIFICATION",
  ResourceAlreadyExists: "RESOURCE_ALREADY_EXISTS",
  ResourceInUse: "RESOURCE_IN_USE",
  StatusConflict: "STATUS_CONFLICT",
} as const;
export type ReasonAwsDeadlineCloudFleetsApi =
  | (typeof ReasonAwsDeadlineCloudFleetsApi)[keyof typeof ReasonAwsDeadlineCloudFleetsApi]
  | (string & {});

export const reasonAwsDeadlineCloudFleetsApiSchema: EnumSchema<ReasonAwsDeadlineCloudFleetsApi> =
  s.enumOf<ReasonAwsDeadlineCloudFleetsApi>(ReasonAwsDeadlineCloudFleetsApi);
