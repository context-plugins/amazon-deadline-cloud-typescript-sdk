import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sortOrderParameterSortExpressionSchema,
  type SortOrderParameterSortExpression,
} from "./sort-order-parameter-sort-expression.js";

export type ParameterSortExpression = {
  /** The sort order for the parameter. */
  sortOrder: SortOrderParameterSortExpression;
  /** The parameter name to sort by. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterSortExpressionSchema: Schema<ParameterSortExpression> =
  s.object<ParameterSortExpression>(
    {
      sortOrder: sortOrderParameterSortExpressionSchema,
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
