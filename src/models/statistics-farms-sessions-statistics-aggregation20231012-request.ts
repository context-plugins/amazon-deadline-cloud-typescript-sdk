import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatisticsFarmsSessionsStatisticsAggregation20231012Request = {
  Sum: "SUM",
  Min: "MIN",
  Max: "MAX",
  Avg: "AVG",
} as const;
export type StatisticsFarmsSessionsStatisticsAggregation20231012Request =
  | (typeof StatisticsFarmsSessionsStatisticsAggregation20231012Request)[keyof typeof StatisticsFarmsSessionsStatisticsAggregation20231012Request]
  | (string & {});

export const statisticsFarmsSessionsStatisticsAggregation20231012RequestSchema: EnumSchema<StatisticsFarmsSessionsStatisticsAggregation20231012Request> =
  s.enumOf<StatisticsFarmsSessionsStatisticsAggregation20231012Request>(
    StatisticsFarmsSessionsStatisticsAggregation20231012Request,
  );
