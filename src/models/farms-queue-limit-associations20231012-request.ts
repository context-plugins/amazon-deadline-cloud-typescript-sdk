import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FarmsQueueLimitAssociations20231012Request = {
  /** The unique identifier of the queue to associate with the limit. */
  queueId: string;
  /** The unique identifier of the limit to associate with the queue. */
  limitId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueueLimitAssociations20231012RequestSchema: Schema<FarmsQueueLimitAssociations20231012Request> =
  s.object<FarmsQueueLimitAssociations20231012Request>(
    {
      queueId: s.string(),
      limitId: s.string(),
    },
    { additionalProperties: s.json() },
  );
