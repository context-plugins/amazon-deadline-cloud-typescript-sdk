import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorSchema, type Operator } from "./operator.js";

export type DateTimeFilterExpression = {
  /** The name of the date-time field to filter on. */
  name: string;
  /** The type of comparison to use to filter the results. */
  operator: Operator;
  /** The date and time. */
  dateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateTimeFilterExpressionSchema: Schema<DateTimeFilterExpression> =
  s.object<DateTimeFilterExpression>(
    {
      name: s.string(),
      operator: operatorSchema,
      dateTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
