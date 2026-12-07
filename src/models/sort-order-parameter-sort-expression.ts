import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort order for the parameter. */
export const SortOrderParameterSortExpression = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type SortOrderParameterSortExpression =
  | (typeof SortOrderParameterSortExpression)[keyof typeof SortOrderParameterSortExpression]
  | (string & {});

export const sortOrderParameterSortExpressionSchema: EnumSchema<SortOrderParameterSortExpression> =
  s.enumOf<SortOrderParameterSortExpression>(SortOrderParameterSortExpression);
