import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingStatusGetFleetResponseSchema,
  type AutoScalingStatusGetFleetResponse,
} from "./auto-scaling-status-get-fleet-response.js";
import { fleetCapabilitiesSchema, type FleetCapabilities } from "./fleet-capabilities.js";
import { fleetConfigurationSchema, type FleetConfiguration } from "./fleet-configuration.js";
import { hostConfigurationSchema, type HostConfiguration } from "./host-configuration.js";
import {
  statusAwsDeadlineCloudFleetsApiSchema,
  type StatusAwsDeadlineCloudFleetsApi,
} from "./status-aws-deadline-cloud-fleets-api.js";

export type GetFleetResponse = {
  /** The fleet ID. */
  fleetId: string;
  /** The farm ID of the farm in the fleet. */
  farmId: string;
  /**
   * The display name of the fleet. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /** The status of the fleet. */
  status: StatusAwsDeadlineCloudFleetsApi;
  /** A message that communicates a suspended status of the fleet. */
  statusMessage?: string;
  /** The Auto Scaling status of the fleet. Either GROWING, STEADY, or SHRINKING. */
  autoScalingStatus?: AutoScalingStatusGetFleetResponse;
  /** The number of target workers in the fleet. */
  targetWorkerCount?: number;
  /** The number of workers in the fleet. */
  workerCount: number;
  /** The minimum number of workers specified in the fleet. */
  minWorkerCount: number;
  /** The maximum number of workers specified in the fleet. */
  maxWorkerCount: number;
  /** Exactly one member is set. */
  configuration: FleetConfiguration;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /**
   * The description of the fleet. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  hostConfiguration?: HostConfiguration;
  capabilities?: FleetCapabilities;
  /** The IAM role ARN. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFleetResponseSchema: Schema<GetFleetResponse> = s.object<GetFleetResponse>(
  {
    fleetId: s.string(),
    farmId: s.string(),
    displayName: s.string(),
    status: statusAwsDeadlineCloudFleetsApiSchema,
    statusMessage: s.optional(s.string()),
    autoScalingStatus: s.optional(s.lazy(() => autoScalingStatusGetFleetResponseSchema)),
    targetWorkerCount: s.optional(s.int()),
    workerCount: s.int(),
    minWorkerCount: s.int(),
    maxWorkerCount: s.int(),
    configuration: fleetConfigurationSchema,
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    description: s.optional(s.string()),
    hostConfiguration: s.optional(s.lazy(() => hostConfigurationSchema)),
    capabilities: s.optional(s.lazy(() => fleetCapabilitiesSchema)),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
