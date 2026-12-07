import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal's membership level for the associated job. */
export const MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request =
  | (typeof MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request)[keyof typeof MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request]
  | (string & {});

export const membershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema: EnumSchema<MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request> =
  s.enumOf<MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request>(
    MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request,
  );
