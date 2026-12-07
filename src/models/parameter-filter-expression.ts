import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operatorParameterFilterExpressionSchema,
  type OperatorParameterFilterExpression,
} from "./operator-parameter-filter-expression.js";

export type ParameterFilterExpression = {
  /** The name of the parameter to filter on. */
  name: string;
  /** The type of comparison to use to filter results. */
  operator: OperatorParameterFilterExpression;
  /** The parameter's value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterFilterExpressionSchema: Schema<ParameterFilterExpression> =
  s.object<ParameterFilterExpression>(
    {
      name: s.string(),
      operator: operatorParameterFilterExpressionSchema,
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
