import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The fleet member's membership level. */
export const MembershipLevelFleetMember = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelFleetMember =
  | (typeof MembershipLevelFleetMember)[keyof typeof MembershipLevelFleetMember]
  | (string & {});

export const membershipLevelFleetMemberSchema: EnumSchema<MembershipLevelFleetMember> =
  s.enumOf<MembershipLevelFleetMember>(MembershipLevelFleetMember);
