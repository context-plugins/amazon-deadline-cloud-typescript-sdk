import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GroupBy = {
  QueueId: "QUEUE_ID",
  FleetId: "FLEET_ID",
  JobId: "JOB_ID",
  UserId: "USER_ID",
  UsageType: "USAGE_TYPE",
  InstanceType: "INSTANCE_TYPE",
  LicenseProduct: "LICENSE_PRODUCT",
} as const;
export type GroupBy = (typeof GroupBy)[keyof typeof GroupBy] | (string & {});

export const groupBySchema: EnumSchema<GroupBy> = s.enumOf<GroupBy>(GroupBy);
