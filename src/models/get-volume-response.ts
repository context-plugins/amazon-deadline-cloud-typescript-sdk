import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type GetVolumeResponse = {
  /** The volume ID. */
  volumeId: string;
  /** The farm ID of the farm that contains the fleet. */
  farmId: string;
  /** The fleet ID of the fleet that contains the volume. */
  fleetId: string;
  /** The state of the volume. */
  state: State;
  /** The volume size in GiB. */
  sizeGiB: number;
  /** The Availability Zone ID of the volume. */
  availabilityZoneId: string;
  /** The worker ID of the worker the volume is attached to. */
  attachedWorkerId?: string;
  /** The EBS volume type. @default "gp3" */
  volumeType?: "gp3";
  /** The IOPS of the volume. */
  iops?: number;
  /** The throughput of the volume in MiB. */
  throughputMiB?: number;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The date and time the volume was last assigned to a worker. */
  lastAssignedAt?: Date;
  /** The date and time the volume was last released from a worker. */
  lastReleasedAt?: Date;
  /** The date and time the volume expires and will be deleted. */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVolumeResponseSchema: Schema<GetVolumeResponse> = s.object<GetVolumeResponse>(
  {
    volumeId: s.string(),
    farmId: s.string(),
    fleetId: s.string(),
    state: stateSchema,
    sizeGiB: s.int(),
    availabilityZoneId: s.string(),
    attachedWorkerId: s.optional(s.string()),
    volumeType: s.defaulted(s.literal("gp3"), "gp3"),
    iops: s.optional(s.int()),
    throughputMiB: s.optional(s.int()),
    createdAt: s.dateTime(),
    lastAssignedAt: s.optional(s.dateTime()),
    lastReleasedAt: s.optional(s.dateTime()),
    expiresAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
