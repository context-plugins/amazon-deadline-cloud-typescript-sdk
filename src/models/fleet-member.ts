import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelFleetMemberSchema,
  type MembershipLevelFleetMember,
} from "./membership-level-fleet-member.js";
import {
  principalTypeFleetMemberSchema,
  type PrincipalTypeFleetMember,
} from "./principal-type-fleet-member.js";

export type FleetMember = {
  /** The farm ID. */
  farmId: string;
  /** The fleet ID. */
  fleetId: string;
  /** The principal ID of the fleet member. */
  principalId: string;
  /** The principal type of the fleet member. */
  principalType: PrincipalTypeFleetMember;
  /** The identity store ID. */
  identityStoreId: string;
  /** The fleet member's membership level. */
  membershipLevel: MembershipLevelFleetMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetMemberSchema: Schema<FleetMember> = s.object<FleetMember>(
  {
    farmId: s.string(),
    fleetId: s.string(),
    principalId: s.string(),
    principalType: principalTypeFleetMemberSchema,
    identityStoreId: s.string(),
    membershipLevel: membershipLevelFleetMemberSchema,
  },
  { additionalProperties: s.json() },
);
