import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateQueueResponse = {
  /** The queue ID. */
  queueId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQueueResponseSchema: Schema<CreateQueueResponse> = s.object<CreateQueueResponse>(
  {
    queueId: s.string(),
  },
  { additionalProperties: s.json() },
);
