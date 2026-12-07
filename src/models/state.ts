import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the volume. */
export const State = {
  PendingCreation: "PENDING_CREATION",
  PendingAttachment: "PENDING_ATTACHMENT",
  InUse: "IN_USE",
  Available: "AVAILABLE",
  PendingDeletion: "PENDING_DELETION",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
