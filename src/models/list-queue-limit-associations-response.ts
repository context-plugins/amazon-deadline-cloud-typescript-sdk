import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queueLimitAssociationSummarySchema,
  type QueueLimitAssociationSummary,
} from "./queue-limit-association-summary.js";

export type ListQueueLimitAssociationsResponse = {
  /** A list of associations between limits and queues in the farm specified in the request. */
  queueLimitAssociations: QueueLimitAssociationSummary[];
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

export const listQueueLimitAssociationsResponseSchema: Schema<ListQueueLimitAssociationsResponse> =
  s.object<ListQueueLimitAssociationsResponse>(
    {
      queueLimitAssociations: s.array(s.lazy(() => queueLimitAssociationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
