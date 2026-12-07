import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type FieldSortExpression = {
  /** The sort order for the field. */
  sortOrder: SortOrder;
  /** The name of the field. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSortExpressionSchema: Schema<FieldSortExpression> = s.object<FieldSortExpression>(
  {
    sortOrder: sortOrderSchema,
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
