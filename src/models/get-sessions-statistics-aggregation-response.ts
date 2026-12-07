import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statisticsSchema, type Statistics } from "./statistics.js";
import {
  statusGetSessionsStatisticsAggregationResponseSchema,
  type StatusGetSessionsStatisticsAggregationResponse,
} from "./status-get-sessions-statistics-aggregation-response.js";

export type GetSessionsStatisticsAggregationResponse = {
  /** The statistics for the specified fleets or queues. */
  statistics?: Statistics[];
  /**
   * The status of the aggregated results. An aggregation may fail or time out if the results are
   * too large. If this happens, you can call the StartSessionsStatisticsAggregation operation after
   * you reduce the aggregation time frame, reduce the number of queues or fleets in the
   * aggregation, or increase the period length. If you call the StartSessionsStatisticsAggregation
   * operation when the status is IN_PROGRESS, you will receive a ThrottlingException.
   */
  status: StatusGetSessionsStatisticsAggregationResponse;
  /** A message that describes the status. */
  statusMessage?: string;
  /**
   * If Deadline Cloud returns nextToken, then there are more results available. The value of
   * nextToken is a unique pagination token for each page. To retrieve the next page, call the
   * operation again using the returned token. Keep all other arguments unchanged. If no results
   * remain, then nextToken is set to null. Each pagination token expires after 24 hours. If you
   * provide a token that isn't valid, then you receive an HTTP 400 ValidationException error.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionsStatisticsAggregationResponseSchema: Schema<GetSessionsStatisticsAggregationResponse> =
  s.object<GetSessionsStatisticsAggregationResponse>(
    {
      statistics: s.optional(s.array(s.lazy(() => statisticsSchema))),
      status: statusGetSessionsStatisticsAggregationResponseSchema,
      statusMessage: s.optional(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
