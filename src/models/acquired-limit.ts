import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcquiredLimit = {
  /** The unique identifier of the limit. */
  limitId: string;
  /** The number of limit resources used. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acquiredLimitSchema: Schema<AcquiredLimit> = s.object<AcquiredLimit>(
  {
    limitId: s.string(),
    count: s.int(),
  },
  { additionalProperties: s.json() },
);
