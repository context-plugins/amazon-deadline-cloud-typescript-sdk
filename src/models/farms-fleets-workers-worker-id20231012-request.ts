import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPropertiesRequestSchema, type HostPropertiesRequest } from "./host-properties-request.js";
import {
  statusFarmsFleetsWorkersWorkerId20231012RequestSchema,
  type StatusFarmsFleetsWorkersWorkerId20231012Request,
} from "./status-farms-fleets-workers-worker-id20231012-request.js";
import { workerCapabilitiesSchema, type WorkerCapabilities } from "./worker-capabilities.js";

export type FarmsFleetsWorkersWorkerId20231012Request = {
  /** The worker status to update. */
  status?: StatusFarmsFleetsWorkersWorkerId20231012Request;
  capabilities?: WorkerCapabilities;
  hostProperties?: HostPropertiesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsFleetsWorkersWorkerId20231012RequestSchema: Schema<FarmsFleetsWorkersWorkerId20231012Request> =
  s.object<FarmsFleetsWorkersWorkerId20231012Request>(
    {
      status: s.optional(s.lazy(() => statusFarmsFleetsWorkersWorkerId20231012RequestSchema)),
      capabilities: s.optional(s.lazy(() => workerCapabilitiesSchema)),
      hostProperties: s.optional(s.lazy(() => hostPropertiesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
