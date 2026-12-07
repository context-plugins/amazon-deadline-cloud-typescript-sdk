import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type VolumeSummary = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeSummarySchema: Schema<VolumeSummary> = s.object<VolumeSummary>(
  {
    volumeId: s.string(),
    farmId: s.string(),
    fleetId: s.string(),
    state: stateSchema,
    sizeGiB: s.int(),
    availabilityZoneId: s.string(),
    attachedWorkerId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
