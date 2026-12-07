import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLimitResponse = {
  /**
   * A unique identifier for the limit. Use this identifier in other operations, such as
   * CreateQueueLimitAssociation and DeleteLimit.
   */
  limitId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLimitResponseSchema: Schema<CreateLimitResponse> = s.object<CreateLimitResponse>(
  {
    limitId: s.string(),
  },
  { additionalProperties: s.json() },
);
