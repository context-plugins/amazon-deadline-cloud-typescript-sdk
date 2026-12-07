import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workerSearchSummarySchema, type WorkerSearchSummary } from "./worker-search-summary.js";

export type SearchWorkersResponse = {
  /** The workers for the search. */
  workers: WorkerSearchSummary[];
  /** The next item offset for the search results. */
  nextItemOffset?: number;
  /** The total number of results in the search. */
  totalResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchWorkersResponseSchema: Schema<SearchWorkersResponse> = s.object<SearchWorkersResponse>(
  {
    workers: s.array(s.lazy(() => workerSearchSummarySchema)),
    nextItemOffset: s.optional(s.int()),
    totalResults: s.int(),
  },
  { additionalProperties: s.json() },
);
