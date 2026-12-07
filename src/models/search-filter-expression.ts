import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dateTimeFilterExpressionSchema,
  type DateTimeFilterExpression,
} from "./date-time-filter-expression.js";
import {
  parameterFilterExpressionSchema,
  type ParameterFilterExpression,
} from "./parameter-filter-expression.js";
import {
  searchGroupedFilterExpressionsSchema,
  type SearchGroupedFilterExpressions,
} from "./search-grouped-filter-expressions.js";
import {
  searchTermFilterExpressionSchema,
  type SearchTermFilterExpression,
} from "./search-term-filter-expression.js";
import { stringFilterExpressionSchema, type StringFilterExpression } from "./string-filter-expression.js";
import {
  stringListFilterExpressionSchema,
  type StringListFilterExpression,
} from "./string-list-filter-expression.js";

/** Exactly one member is set. */
export type SearchFilterExpression = {
  dateTimeFilter?: DateTimeFilterExpression;
  parameterFilter?: ParameterFilterExpression;
  searchTermFilter?: SearchTermFilterExpression;
  stringFilter?: StringFilterExpression;
  stringListFilter?: StringListFilterExpression;
  groupFilter?: SearchGroupedFilterExpressions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchFilterExpressionSchema: Schema<SearchFilterExpression> = s.object<SearchFilterExpression>(
  {
    dateTimeFilter: s.optional(s.lazy(() => dateTimeFilterExpressionSchema)),
    parameterFilter: s.optional(s.lazy(() => parameterFilterExpressionSchema)),
    searchTermFilter: s.optional(s.lazy(() => searchTermFilterExpressionSchema)),
    stringFilter: s.optional(s.lazy(() => stringFilterExpressionSchema)),
    stringListFilter: s.optional(s.lazy(() => stringListFilterExpressionSchema)),
    groupFilter: s.optional(s.lazy(() => searchGroupedFilterExpressionsSchema)),
  },
  { additionalProperties: s.json() },
);
