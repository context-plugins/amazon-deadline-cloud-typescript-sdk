import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon EC2 instance type. */
export const TypeAwsDeadlineCloudFleetsApi = {
  OnDemand: "on-demand",
  Spot: "spot",
  WaitAndSave: "wait-and-save",
} as const;
export type TypeAwsDeadlineCloudFleetsApi =
  | (typeof TypeAwsDeadlineCloudFleetsApi)[keyof typeof TypeAwsDeadlineCloudFleetsApi]
  | (string & {});

export const typeAwsDeadlineCloudFleetsApiSchema: EnumSchema<TypeAwsDeadlineCloudFleetsApi> =
  s.enumOf<TypeAwsDeadlineCloudFleetsApi>(TypeAwsDeadlineCloudFleetsApi);
