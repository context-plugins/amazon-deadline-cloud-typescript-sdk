import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceManagedEc2AutoScalingConfiguration = {
  /**
   * The number of idle workers maintained and ready to process incoming tasks. The default is 0.
   */
  standbyWorkerCount?: number;
  /**
   * The number of seconds that a worker can remain idle before it is shut down. The default is 300
   * seconds (5 minutes).
   */
  workerIdleDurationSeconds?: number;
  /**
   * The number of workers that can be added per minute to the fleet. The default is 10 workers per
   * minute.
   */
  scaleOutWorkersPerMinute?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceManagedEc2AutoScalingConfigurationSchema: Schema<ServiceManagedEc2AutoScalingConfiguration> =
  s.object<ServiceManagedEc2AutoScalingConfiguration>(
    {
      standbyWorkerCount: s.optional(s.int()),
      workerIdleDurationSeconds: s.optional(s.int()),
      scaleOutWorkersPerMinute: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
