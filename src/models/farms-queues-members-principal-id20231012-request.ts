import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelFarmsQueuesMembersPrincipalId20231012RequestSchema,
  type MembershipLevelFarmsQueuesMembersPrincipalId20231012Request,
} from "./membership-level-farms-queues-members-principal-id20231012-request.js";
import {
  principalTypeFarmsQueuesMembersPrincipalId20231012RequestSchema,
  type PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request,
} from "./principal-type-farms-queues-members-principal-id20231012-request.js";

export type FarmsQueuesMembersPrincipalId20231012Request = {
  /** The member's principal type to associate with the queue. */
  principalType: PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request;
  /** The member's identity store ID to associate with the queue. */
  identityStoreId: string;
  /** The principal's membership level for the associated queue. */
  membershipLevel: MembershipLevelFarmsQueuesMembersPrincipalId20231012Request;
  /**
   * The Region of the IAM Identity Center instance. If not provided, the service defaults to the
   * Region of the farm.
   */
  identityCenterRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesMembersPrincipalId20231012RequestSchema: Schema<FarmsQueuesMembersPrincipalId20231012Request> =
  s.object<FarmsQueuesMembersPrincipalId20231012Request>(
    {
      principalType: principalTypeFarmsQueuesMembersPrincipalId20231012RequestSchema,
      identityStoreId: s.string(),
      membershipLevel: membershipLevelFarmsQueuesMembersPrincipalId20231012RequestSchema,
      identityCenterRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
