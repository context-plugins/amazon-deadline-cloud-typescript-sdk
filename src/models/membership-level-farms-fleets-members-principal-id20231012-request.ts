import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal's membership level for the associated fleet. */
export const MembershipLevelFarmsFleetsMembersPrincipalId20231012Request = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelFarmsFleetsMembersPrincipalId20231012Request =
  | (typeof MembershipLevelFarmsFleetsMembersPrincipalId20231012Request)[keyof typeof MembershipLevelFarmsFleetsMembersPrincipalId20231012Request]
  | (string & {});

export const membershipLevelFarmsFleetsMembersPrincipalId20231012RequestSchema: EnumSchema<MembershipLevelFarmsFleetsMembersPrincipalId20231012Request> =
  s.enumOf<MembershipLevelFarmsFleetsMembersPrincipalId20231012Request>(
    MembershipLevelFarmsFleetsMembersPrincipalId20231012Request,
  );
