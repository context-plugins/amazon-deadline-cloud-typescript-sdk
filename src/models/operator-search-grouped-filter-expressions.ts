import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operators to include in the search. */
export const OperatorSearchGroupedFilterExpressions = {
  And: "AND",
  Or: "OR",
} as const;
export type OperatorSearchGroupedFilterExpressions =
  | (typeof OperatorSearchGroupedFilterExpressions)[keyof typeof OperatorSearchGroupedFilterExpressions]
  | (string & {});

export const operatorSearchGroupedFilterExpressionsSchema: EnumSchema<OperatorSearchGroupedFilterExpressions> =
  s.enumOf<OperatorSearchGroupedFilterExpressions>(OperatorSearchGroupedFilterExpressions);
