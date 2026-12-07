import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal's membership level for the associated farm. */
export const MembershipLevelFarmsMembers20231012Request = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelFarmsMembers20231012Request =
  | (typeof MembershipLevelFarmsMembers20231012Request)[keyof typeof MembershipLevelFarmsMembers20231012Request]
  | (string & {});

export const membershipLevelFarmsMembers20231012RequestSchema: EnumSchema<MembershipLevelFarmsMembers20231012Request> =
  s.enumOf<MembershipLevelFarmsMembers20231012Request>(MembershipLevelFarmsMembers20231012Request);
