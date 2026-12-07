import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingStatusSchema, type AutoScalingStatus } from "./auto-scaling-status.js";
import { fleetConfigurationSchema, type FleetConfiguration } from "./fleet-configuration.js";
import {
  statusAwsDeadlineCloudFleetsApiSchema,
  type StatusAwsDeadlineCloudFleetsApi,
} from "./status-aws-deadline-cloud-fleets-api.js";

export type FleetSummary = {
  /** The fleet ID. */
  fleetId: string;
  /** The farm ID. */
  farmId: string;
  /**
   * The display name of the fleet summary to update. This field can store any content. Escape or
   * encode this content before displaying it on a webpage or any other system that might interpret
   * the content of this field.
   */
  displayName: string;
  /** The status of the fleet. */
  status: StatusAwsDeadlineCloudFleetsApi;
  /** A message that communicates a suspended status of the fleet. */
  statusMessage?: string;
  /** The Auto Scaling status of a fleet. */
  autoScalingStatus?: AutoScalingStatus;
  /** The target number of workers in a fleet. */
  targetWorkerCount?: number;
  /** The number of workers in the fleet summary. */
  workerCount: number;
  /** The minimum number of workers in the fleet. */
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetSummarySchema: Schema<FleetSummary> = s.object<FleetSummary>(
  {
    fleetId: s.string(),
    farmId: s.string(),
    displayName: s.string(),
    status: statusAwsDeadlineCloudFleetsApiSchema,
    statusMessage: s.optional(s.string()),
    autoScalingStatus: s.optional(s.lazy(() => autoScalingStatusSchema)),
    targetWorkerCount: s.optional(s.int()),
    workerCount: s.int(),
    minWorkerCount: s.int(),
    maxWorkerCount: s.int(),
    configuration: fleetConfigurationSchema,
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
