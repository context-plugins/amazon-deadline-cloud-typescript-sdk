import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriorityBalancedSchedulingConfiguration = {
  /**
   * The rendering task buffer controls worker stickiness. A worker only switches from its current
   * job to another job at the same priority if the other job has fewer rendering tasks by more than
   * this buffer value. Higher values make workers stickier to their current jobs. The default value
   * is 1.
   */
  renderingTaskBuffer?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priorityBalancedSchedulingConfigurationSchema: Schema<PriorityBalancedSchedulingConfiguration> =
  s.object<PriorityBalancedSchedulingConfiguration>(
    {
      renderingTaskBuffer: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
