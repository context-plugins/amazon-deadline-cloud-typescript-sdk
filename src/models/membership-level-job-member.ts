import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The job member's membership level. */
export const MembershipLevelJobMember = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelJobMember =
  | (typeof MembershipLevelJobMember)[keyof typeof MembershipLevelJobMember]
  | (string & {});

export const membershipLevelJobMemberSchema: EnumSchema<MembershipLevelJobMember> =
  s.enumOf<MembershipLevelJobMember>(MembershipLevelJobMember);
