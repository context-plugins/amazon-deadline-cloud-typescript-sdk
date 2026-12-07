import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the aggregated results. An aggregation may fail or time out if the results are too
 * large. If this happens, you can call the StartSessionsStatisticsAggregation operation after you
 * reduce the aggregation time frame, reduce the number of queues or fleets in the aggregation, or
 * increase the period length. If you call the StartSessionsStatisticsAggregation operation when the
 * status is IN_PROGRESS, you will receive a ThrottlingException.
 */
export const StatusGetSessionsStatisticsAggregationResponse = {
  InProgress: "IN_PROGRESS",
  Timeout: "TIMEOUT",
  Failed: "FAILED",
  Completed: "COMPLETED",
} as const;
export type StatusGetSessionsStatisticsAggregationResponse =
  | (typeof StatusGetSessionsStatisticsAggregationResponse)[keyof typeof StatusGetSessionsStatisticsAggregationResponse]
  | (string & {});

export const statusGetSessionsStatisticsAggregationResponseSchema: EnumSchema<StatusGetSessionsStatisticsAggregationResponse> =
  s.enumOf<StatusGetSessionsStatisticsAggregationResponse>(StatusGetSessionsStatisticsAggregationResponse);
