import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSortExpressionSchema, type FieldSortExpression } from "./field-sort-expression.js";
import { parameterSortExpressionSchema, type ParameterSortExpression } from "./parameter-sort-expression.js";
import { userJobsFirstSchema, type UserJobsFirst } from "./user-jobs-first.js";

/** Exactly one member is set. */
export type SearchSortExpression = {
  userJobsFirst?: UserJobsFirst;
  fieldSort?: FieldSortExpression;
  parameterSort?: ParameterSortExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSortExpressionSchema: Schema<SearchSortExpression> = s.object<SearchSortExpression>(
  {
    userJobsFirst: s.optional(s.lazy(() => userJobsFirstSchema)),
    fieldSort: s.optional(s.lazy(() => fieldSortExpressionSchema)),
    parameterSort: s.optional(s.lazy(() => parameterSortExpressionSchema)),
  },
  { additionalProperties: s.json() },
);
