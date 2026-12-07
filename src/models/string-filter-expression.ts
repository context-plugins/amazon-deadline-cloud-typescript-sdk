import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorVariantApptjqSchema, type OperatorVariantApptjq } from "./operator-variant-apptjq.js";

export type StringFilterExpression = {
  /** The field name to search. */
  name: string;
  /** The type of comparison to use for this search. */
  operator: OperatorVariantApptjq;
  /** The string to search for. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringFilterExpressionSchema: Schema<StringFilterExpression> = s.object<StringFilterExpression>(
  {
    name: s.string(),
    operator: operatorVariantApptjqSchema,
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
