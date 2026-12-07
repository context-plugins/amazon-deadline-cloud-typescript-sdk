import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal's membership level for the associated queue. */
export const MembershipLevelFarmsQueuesMembersPrincipalId20231012Request = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelFarmsQueuesMembersPrincipalId20231012Request =
  | (typeof MembershipLevelFarmsQueuesMembersPrincipalId20231012Request)[keyof typeof MembershipLevelFarmsQueuesMembersPrincipalId20231012Request]
  | (string & {});

export const membershipLevelFarmsQueuesMembersPrincipalId20231012RequestSchema: EnumSchema<MembershipLevelFarmsQueuesMembersPrincipalId20231012Request> =
  s.enumOf<MembershipLevelFarmsQueuesMembersPrincipalId20231012Request>(
    MembershipLevelFarmsQueuesMembersPrincipalId20231012Request,
  );
