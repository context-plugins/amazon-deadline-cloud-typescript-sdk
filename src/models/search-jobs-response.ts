import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSearchSummarySchema, type JobSearchSummary } from "./job-search-summary.js";

export type SearchJobsResponse = {
  /** The jobs in the search. */
  jobs: JobSearchSummary[];
  /** The next item offset for the search results. */
  nextItemOffset?: number;
  /** The total number of results in the search. */
  totalResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchJobsResponseSchema: Schema<SearchJobsResponse> = s.object<SearchJobsResponse>(
  {
    jobs: s.array(s.lazy(() => jobSearchSummarySchema)),
    nextItemOffset: s.optional(s.int()),
    totalResults: s.int(),
  },
  { additionalProperties: s.json() },
);
