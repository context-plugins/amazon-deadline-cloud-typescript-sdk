import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schedulingMaxPriorityOverrideSchema,
  type SchedulingMaxPriorityOverride,
} from "./scheduling-max-priority-override.js";
import {
  schedulingMinPriorityOverrideSchema,
  type SchedulingMinPriorityOverride,
} from "./scheduling-min-priority-override.js";

export type WeightedBalancedSchedulingConfiguration = {
  /**
   * The weight applied to job priority in the scheduling formula. Higher values give more influence
   * to job priority. A value of 0 means priority is ignored. The default value is 100.0.
   */
  priorityWeight?: number;
  /**
   * The weight applied to the number of errors on a job. A negative value means jobs without errors
   * are scheduled first. A value of 0 means errors are ignored. The default value is -10.0.
   */
  errorWeight?: number;
  /**
   * The weight applied to job submission time. A positive value means earlier jobs are scheduled
   * first. A value of 0 means submission time is ignored. The default value is 3.0.
   */
  submissionTimeWeight?: number;
  /**
   * The weight applied to the number of tasks currently rendering on a job. A negative value means
   * jobs that are not already rendering are scheduled next. A value of 0 means the rendering state
   * is ignored. The default value is -100.0.
   */
  renderingTaskWeight?: number;
  /**
   * The rendering task buffer is subtracted from the number of rendering tasks before applying the
   * rendering task weight. This creates a stickiness effect where workers prefer to stay with their
   * current job. Higher values make workers stickier. The default value is 1. The buffer is only
   * applied in the weight calculation for a job if the worker is currently assigned to that job.
   */
  renderingTaskBuffer?: number;
  /** Exactly one member is set. */
  maxPriorityOverride?: SchedulingMaxPriorityOverride;
  /** Exactly one member is set. */
  minPriorityOverride?: SchedulingMinPriorityOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weightedBalancedSchedulingConfigurationSchema: Schema<WeightedBalancedSchedulingConfiguration> =
  s.object<WeightedBalancedSchedulingConfiguration>(
    {
      priorityWeight: s.optional(s.float64()),
      errorWeight: s.optional(s.float64()),
      submissionTimeWeight: s.optional(s.float64()),
      renderingTaskWeight: s.optional(s.float64()),
      renderingTaskBuffer: s.optional(s.int()),
      maxPriorityOverride: s.optional(s.lazy(() => schedulingMaxPriorityOverrideSchema)),
      minPriorityOverride: s.optional(s.lazy(() => schedulingMinPriorityOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
