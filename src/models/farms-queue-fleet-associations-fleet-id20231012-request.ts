import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusFarmsQueueFleetAssociationsFleetId20231012RequestSchema,
  type StatusFarmsQueueFleetAssociationsFleetId20231012Request,
} from "./status-farms-queue-fleet-associations-fleet-id20231012-request.js";

export type FarmsQueueFleetAssociationsFleetId20231012Request = {
  /** The status to update. */
  status: StatusFarmsQueueFleetAssociationsFleetId20231012Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueueFleetAssociationsFleetId20231012RequestSchema: Schema<FarmsQueueFleetAssociationsFleetId20231012Request> =
  s.object<FarmsQueueFleetAssociationsFleetId20231012Request>(
    {
      status: statusFarmsQueueFleetAssociationsFleetId20231012RequestSchema,
    },
    { additionalProperties: s.json() },
  );
