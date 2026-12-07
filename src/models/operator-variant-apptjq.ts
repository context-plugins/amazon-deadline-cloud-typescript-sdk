import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to use for this search. */
export const OperatorVariantApptjq = {
  Equal: "EQUAL",
  NotEqual: "NOT_EQUAL",
  GreaterThanEqualTo: "GREATER_THAN_EQUAL_TO",
  GreaterThan: "GREATER_THAN",
  LessThanEqualTo: "LESS_THAN_EQUAL_TO",
  LessThan: "LESS_THAN",
  AnyEquals: "ANY_EQUALS",
  AllNotEquals: "ALL_NOT_EQUALS",
} as const;
export type OperatorVariantApptjq =
  | (typeof OperatorVariantApptjq)[keyof typeof OperatorVariantApptjq]
  | (string & {});

export const operatorVariantApptjqSchema: EnumSchema<OperatorVariantApptjq> =
  s.enumOf<OperatorVariantApptjq>(OperatorVariantApptjq);
