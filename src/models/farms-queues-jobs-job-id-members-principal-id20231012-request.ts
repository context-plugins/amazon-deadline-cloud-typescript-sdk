import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema,
  type MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request,
} from "./membership-level-farms-queues-jobs-job-id-members-principal-id20231012-request.js";
import {
  principalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema,
  type PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request,
} from "./principal-type-farms-queues-jobs-job-id-members-principal-id20231012-request.js";

export type FarmsQueuesJobsJobIdMembersPrincipalId20231012Request = {
  /** The member's principal type to associate with the job. */
  principalType: PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request;
  /** The member's identity store ID to associate with the job. */
  identityStoreId: string;
  /** The principal's membership level for the associated job. */
  membershipLevel: MembershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012Request;
  /**
   * The Region of the IAM Identity Center instance. If not provided, the service defaults to the
   * Region of the farm.
   */
  identityCenterRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema: Schema<FarmsQueuesJobsJobIdMembersPrincipalId20231012Request> =
  s.object<FarmsQueuesJobsJobIdMembersPrincipalId20231012Request>(
    {
      principalType: principalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema,
      identityStoreId: s.string(),
      membershipLevel: membershipLevelFarmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema,
      identityCenterRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
