import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { farmMemberSchema, type FarmMember } from "./farm-member.js";
import { fleetMemberSchema, type FleetMember } from "./fleet-member.js";
import { jobMemberSchema, type JobMember } from "./job-member.js";
import { queueMemberSchema, type QueueMember } from "./queue-member.js";

/** Exactly one member is set. */
export type MembershipSummary = {
  farm?: FarmMember;
  queue?: QueueMember;
  fleet?: FleetMember;
  job?: JobMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipSummarySchema: Schema<MembershipSummary> = s.object<MembershipSummary>(
  {
    farm: s.optional(s.lazy(() => farmMemberSchema)),
    queue: s.optional(s.lazy(() => queueMemberSchema)),
    fleet: s.optional(s.lazy(() => fleetMemberSchema)),
    job: s.optional(s.lazy(() => jobMemberSchema)),
  },
  { additionalProperties: s.json() },
);
