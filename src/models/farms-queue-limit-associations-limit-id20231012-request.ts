import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusFarmsQueueLimitAssociationsLimitId20231012RequestSchema,
  type StatusFarmsQueueLimitAssociationsLimitId20231012Request,
} from "./status-farms-queue-limit-associations-limit-id20231012-request.js";

export type FarmsQueueLimitAssociationsLimitId20231012Request = {
  /**
   * Sets the status of the limit. You can mark the limit active, or you can stop usage of the limit
   * and either complete existing tasks or cancel any existing tasks immediately.
   */
  status: StatusFarmsQueueLimitAssociationsLimitId20231012Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueueLimitAssociationsLimitId20231012RequestSchema: Schema<FarmsQueueLimitAssociationsLimitId20231012Request> =
  s.object<FarmsQueueLimitAssociationsLimitId20231012Request>(
    {
      status: statusFarmsQueueLimitAssociationsLimitId20231012RequestSchema,
    },
    { additionalProperties: s.json() },
  );
