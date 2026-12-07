import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  priorityBalancedSchedulingConfigurationSchema,
  type PriorityBalancedSchedulingConfiguration,
} from "./priority-balanced-scheduling-configuration.js";
import {
  weightedBalancedSchedulingConfigurationSchema,
  type WeightedBalancedSchedulingConfiguration,
} from "./weighted-balanced-scheduling-configuration.js";

/** Exactly one member is set. */
export type SchedulingConfiguration = {
  priorityFifo?: Record<string, unknown>;
  priorityBalanced?: PriorityBalancedSchedulingConfiguration;
  weightedBalanced?: WeightedBalancedSchedulingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulingConfigurationSchema: Schema<SchedulingConfiguration> =
  s.object<SchedulingConfiguration>(
    {
      priorityFifo: s.optional(s.record(s.string(), s.unknown())),
      priorityBalanced: s.optional(s.lazy(() => priorityBalancedSchedulingConfigurationSchema)),
      weightedBalanced: s.optional(s.lazy(() => weightedBalancedSchedulingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
