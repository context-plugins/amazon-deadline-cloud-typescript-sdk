import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerManagedAutoScalingConfigurationSchema,
  type CustomerManagedAutoScalingConfiguration,
} from "./customer-managed-auto-scaling-configuration.js";
import {
  customerManagedWorkerCapabilitiesSchema,
  type CustomerManagedWorkerCapabilities,
} from "./customer-managed-worker-capabilities.js";
import { modeSchema, type Mode } from "./mode.js";
import { tagPropagationModeSchema, type TagPropagationMode } from "./tag-propagation-mode.js";

export type CustomerManagedFleetConfiguration = {
  /** The Auto Scaling mode for the customer managed fleet. */
  mode: Mode;
  autoScalingConfiguration?: CustomerManagedAutoScalingConfiguration;
  workerCapabilities: CustomerManagedWorkerCapabilities;
  /** The storage profile ID for the customer managed fleet. */
  storageProfileId?: string;
  /** The tag propagation mode for the customer managed fleet. */
  tagPropagationMode?: TagPropagationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerManagedFleetConfigurationSchema: Schema<CustomerManagedFleetConfiguration> =
  s.object<CustomerManagedFleetConfiguration>(
    {
      mode: modeSchema,
      autoScalingConfiguration: s.optional(s.lazy(() => customerManagedAutoScalingConfigurationSchema)),
      workerCapabilities: customerManagedWorkerCapabilitiesSchema,
      storageProfileId: s.optional(s.string()),
      tagPropagationMode: s.optional(s.lazy(() => tagPropagationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
