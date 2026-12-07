import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchGroupedFilterExpressionsSchema,
  type SearchGroupedFilterExpressions,
} from "./search-grouped-filter-expressions.js";
import { searchSortExpressionSchema, type SearchSortExpression } from "./search-sort-expression.js";

export type FarmsSearchTasks20231012Request = {
  filterExpressions?: SearchGroupedFilterExpressions;
  /** The search terms for a resource. */
  sortExpressions?: SearchSortExpression[];
  /** The offset for the search results. */
  itemOffset: number;
  /** Specifies the number of results to return. */
  pageSize?: number;
  /** The queue IDs to include in the search. */
  queueIds: string[];
  /** The job ID for the task search. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsSearchTasks20231012RequestSchema: Schema<FarmsSearchTasks20231012Request> =
  s.object<FarmsSearchTasks20231012Request>(
    {
      filterExpressions: s.optional(s.lazy(() => searchGroupedFilterExpressionsSchema)),
      sortExpressions: s.optional(s.array(s.lazy(() => searchSortExpressionSchema))),
      itemOffset: s.int(),
      pageSize: s.optional(s.int()),
      queueIds: s.array(s.string()),
      jobId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
