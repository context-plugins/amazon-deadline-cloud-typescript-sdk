import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operatorSearchGroupedFilterExpressionsSchema,
  type OperatorSearchGroupedFilterExpressions,
} from "./operator-search-grouped-filter-expressions.js";
import { searchFilterExpressionSchema, type SearchFilterExpression } from "./search-filter-expression.js";

export type SearchGroupedFilterExpressions = {
  /** The filters to use for the search. */
  filters: SearchFilterExpression[];
  /** The operators to include in the search. */
  operator: OperatorSearchGroupedFilterExpressions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchGroupedFilterExpressionsSchema: Schema<SearchGroupedFilterExpressions> =
  s.object<SearchGroupedFilterExpressions>(
    {
      filters: s.array(s.lazy(() => searchFilterExpressionSchema)),
      operator: operatorSearchGroupedFilterExpressionsSchema,
    },
    { additionalProperties: s.json() },
  );
