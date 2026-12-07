import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupBySchema, type GroupBy } from "./group-by.js";
import { periodSchema, type Period } from "./period.js";
import {
  sessionsStatisticsResourcesSchema,
  type SessionsStatisticsResources,
} from "./sessions-statistics-resources.js";
import {
  statisticsFarmsSessionsStatisticsAggregation20231012RequestSchema,
  type StatisticsFarmsSessionsStatisticsAggregation20231012Request,
} from "./statistics-farms-sessions-statistics-aggregation20231012-request.js";

export type FarmsSessionsStatisticsAggregation20231012Request = {
  /** Exactly one member is set. */
  resourceIds: SessionsStatisticsResources;
  /** The Linux timestamp of the date and time that the statistics start. */
  startTime: Date;
  /** The Linux timestamp of the date and time that the statistics end. */
  endTime: Date;
  /** The time zone to use for the statistics. Use UTC notation such as "UTC+8." */
  timezone?: string;
  /** The period to aggregate the statistics. */
  period?: Period;
  /** The field to use to group the statistics. */
  groupBy: GroupBy[];
  /** One to four statistics to return. */
  statistics: StatisticsFarmsSessionsStatisticsAggregation20231012Request[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsSessionsStatisticsAggregation20231012RequestSchema: Schema<FarmsSessionsStatisticsAggregation20231012Request> =
  s.object<FarmsSessionsStatisticsAggregation20231012Request>(
    {
      resourceIds: sessionsStatisticsResourcesSchema,
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      timezone: s.optional(s.string()),
      period: s.optional(s.lazy(() => periodSchema)),
      groupBy: s.array(s.lazy(() => groupBySchema)),
      statistics: s.array(s.lazy(() => statisticsFarmsSessionsStatisticsAggregation20231012RequestSchema)),
    },
    { additionalProperties: s.json() },
  );
