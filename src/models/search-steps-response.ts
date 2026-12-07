import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepSearchSummarySchema, type StepSearchSummary } from "./step-search-summary.js";

export type SearchStepsResponse = {
  /** The steps in the search. */
  steps: StepSearchSummary[];
  /** The next item offset for the search results. */
  nextItemOffset?: number;
  /** The total number of results in the search. */
  totalResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchStepsResponseSchema: Schema<SearchStepsResponse> = s.object<SearchStepsResponse>(
  {
    steps: s.array(s.lazy(() => stepSearchSummarySchema)),
    nextItemOffset: s.optional(s.int()),
    totalResults: s.int(),
  },
  { additionalProperties: s.json() },
);
