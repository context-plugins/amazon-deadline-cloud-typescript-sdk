import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetConfigurationSchema, type FleetConfiguration } from "./fleet-configuration.js";
import { hostConfigurationSchema, type HostConfiguration } from "./host-configuration.js";

export type FarmsFleets20231012RequestUpdateFleet = {
  /**
   * The display name of the fleet to update. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  displayName?: string;
  /**
   * The description of the fleet to update. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  description?: string;
  /** The IAM role ARN that the fleet's workers assume while running jobs. */
  roleArn?: string;
  /** The minimum number of workers in the fleet. */
  minWorkerCount?: number;
  /**
   * The maximum number of workers in the fleet. Deadline Cloud limits the number of workers to less
   * than or equal to the fleet's maximum worker count. The service maintains eventual consistency
   * for the worker count. If you make multiple rapid calls to CreateWorker before the field
   * updates, you might exceed your fleet's maximum worker count. For example, if your
   * maxWorkerCount is 10 and you currently have 9 workers, making two quick CreateWorker calls
   * might successfully create 2 workers instead of 1, resulting in 11 total workers.
   */
  maxWorkerCount?: number;
  /** Exactly one member is set. */
  configuration?: FleetConfiguration;
  hostConfiguration?: HostConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsFleets20231012RequestUpdateFleetSchema: Schema<FarmsFleets20231012RequestUpdateFleet> =
  s.object<FarmsFleets20231012RequestUpdateFleet>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      minWorkerCount: s.optional(s.int()),
      maxWorkerCount: s.optional(s.int()),
      configuration: s.optional(s.lazy(() => fleetConfigurationSchema)),
      hostConfiguration: s.optional(s.lazy(() => hostConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
