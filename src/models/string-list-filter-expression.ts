import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorVariantApptjqSchema, type OperatorVariantApptjq } from "./operator-variant-apptjq.js";

export type StringListFilterExpression = {
  /** The field name to search. */
  name: string;
  /** The type of comparison to use for this search. */
  operator: OperatorVariantApptjq;
  /** The list of string values to search for. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringListFilterExpressionSchema: Schema<StringListFilterExpression> =
  s.object<StringListFilterExpression>(
    {
      name: s.string(),
      operator: operatorVariantApptjqSchema,
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
