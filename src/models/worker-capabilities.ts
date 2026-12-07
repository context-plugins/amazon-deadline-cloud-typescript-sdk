import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workerAmountCapabilitySchema, type WorkerAmountCapability } from "./worker-amount-capability.js";
import {
  workerAttributeCapabilitySchema,
  type WorkerAttributeCapability,
} from "./worker-attribute-capability.js";

export type WorkerCapabilities = {
  /** The worker capabilities amounts on a list of worker capabilities. */
  amounts: WorkerAmountCapability[];
  /** The worker attribute capabilities in the list of attribute capabilities. */
  attributes: WorkerAttributeCapability[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerCapabilitiesSchema: Schema<WorkerCapabilities> = s.object<WorkerCapabilities>(
  {
    amounts: s.array(s.lazy(() => workerAmountCapabilitySchema)),
    attributes: s.array(s.lazy(() => workerAttributeCapabilitySchema)),
  },
  { additionalProperties: s.json() },
);
