import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The queue member's membership level. */
export const MembershipLevelQueueMember = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelQueueMember =
  | (typeof MembershipLevelQueueMember)[keyof typeof MembershipLevelQueueMember]
  | (string & {});

export const membershipLevelQueueMemberSchema: EnumSchema<MembershipLevelQueueMember> =
  s.enumOf<MembershipLevelQueueMember>(MembershipLevelQueueMember);
