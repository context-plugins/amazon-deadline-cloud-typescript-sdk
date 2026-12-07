import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchGroupedFilterExpressionsSchema,
  type SearchGroupedFilterExpressions,
} from "./search-grouped-filter-expressions.js";
import { searchSortExpressionSchema, type SearchSortExpression } from "./search-sort-expression.js";

export type FarmsSearchWorkers20231012Request = {
  filterExpressions?: SearchGroupedFilterExpressions;
  /** The search terms for a resource. */
  sortExpressions?: SearchSortExpression[];
  /** The offset for the search results. */
  itemOffset: number;
  /** Specifies the number of results to return. */
  pageSize?: number;
  /** The fleet ID of the workers to search for. */
  fleetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsSearchWorkers20231012RequestSchema: Schema<FarmsSearchWorkers20231012Request> =
  s.object<FarmsSearchWorkers20231012Request>(
    {
      filterExpressions: s.optional(s.lazy(() => searchGroupedFilterExpressionsSchema)),
      sortExpressions: s.optional(s.array(s.lazy(() => searchSortExpressionSchema))),
      itemOffset: s.int(),
      pageSize: s.optional(s.int()),
      fleetIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
