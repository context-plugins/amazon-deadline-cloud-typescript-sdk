import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSessionsStatisticsAggregationResponse = {
  /**
   * A unique identifier for the aggregated statistics. Use this identifier with the
   * GetAggregatedStatisticsForSessions operation to return the statistics.
   */
  aggregationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSessionsStatisticsAggregationResponseSchema: Schema<StartSessionsStatisticsAggregationResponse> =
  s.object<StartSessionsStatisticsAggregationResponse>(
    {
      aggregationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
