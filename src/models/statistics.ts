import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statsSchema, type Stats } from "./stats.js";
import { usageTypeSchema, type UsageType } from "./usage-type.js";

export type Statistics = {
  /** The queue ID. */
  queueId?: string;
  /** The fleet ID. */
  fleetId?: string;
  /** The job ID. */
  jobId?: string;
  /** The job name. */
  jobName?: string;
  /** The user ID. */
  userId?: string;
  /** The type of usage for the statistics. */
  usageType?: UsageType;
  /** The licensed product. */
  licenseProduct?: string;
  /** The type of instance. */
  instanceType?: string;
  /** The number of instances in a list of statistics. */
  count: number;
  costInUsd: Stats;
  runtimeInSeconds: Stats;
  /** The start time for the aggregation. */
  aggregationStartTime?: Date;
  /** The end time for the aggregation. */
  aggregationEndTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticsSchema: Schema<Statistics> = s.object<Statistics>(
  {
    queueId: s.optional(s.string()),
    fleetId: s.optional(s.string()),
    jobId: s.optional(s.string()),
    jobName: s.optional(s.string()),
    userId: s.optional(s.string()),
    usageType: s.optional(s.lazy(() => usageTypeSchema)),
    licenseProduct: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    count: s.int(),
    costInUsd: statsSchema,
    runtimeInSeconds: statsSchema,
    aggregationStartTime: s.optional(s.dateTime()),
    aggregationEndTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
