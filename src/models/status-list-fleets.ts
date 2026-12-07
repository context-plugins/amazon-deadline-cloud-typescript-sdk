import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListFleets = {
  Active: "ACTIVE",
  CreateInProgress: "CREATE_IN_PROGRESS",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Suspended: "SUSPENDED",
} as const;
export type StatusListFleets = (typeof StatusListFleets)[keyof typeof StatusListFleets] | (string & {});

export const statusListFleetsSchema: EnumSchema<StatusListFleets> =
  s.enumOf<StatusListFleets>(StatusListFleets);
