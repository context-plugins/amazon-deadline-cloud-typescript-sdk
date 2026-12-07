import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to use to filter the results. */
export const Operator = {
  Equal: "EQUAL",
  NotEqual: "NOT_EQUAL",
  GreaterThanEqualTo: "GREATER_THAN_EQUAL_TO",
  GreaterThan: "GREATER_THAN",
  LessThanEqualTo: "LESS_THAN_EQUAL_TO",
  LessThan: "LESS_THAN",
  AnyEquals: "ANY_EQUALS",
  AllNotEquals: "ALL_NOT_EQUALS",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
