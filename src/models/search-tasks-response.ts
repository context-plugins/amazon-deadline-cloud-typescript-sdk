import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSearchSummarySchema, type TaskSearchSummary } from "./task-search-summary.js";

export type SearchTasksResponse = {
  /** Tasks in the search. */
  tasks: TaskSearchSummary[];
  /** The next item offset for the search results. */
  nextItemOffset?: number;
  /** The total number of results in the search. */
  totalResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTasksResponseSchema: Schema<SearchTasksResponse> = s.object<SearchTasksResponse>(
  {
    tasks: s.array(s.lazy(() => taskSearchSummarySchema)),
    nextItemOffset: s.optional(s.int()),
    totalResults: s.int(),
  },
  { additionalProperties: s.json() },
);
