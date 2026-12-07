import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueEnvironmentSummarySchema, type QueueEnvironmentSummary } from "./queue-environment-summary.js";

export type ListQueueEnvironmentsResponse = {
  /** The environments to include in the queue environments list. */
  environments: QueueEnvironmentSummary[];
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

export const listQueueEnvironmentsResponseSchema: Schema<ListQueueEnvironmentsResponse> =
  s.object<ListQueueEnvironmentsResponse>(
    {
      environments: s.array(s.lazy(() => queueEnvironmentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
