import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelQueueMemberSchema,
  type MembershipLevelQueueMember,
} from "./membership-level-queue-member.js";
import {
  principalTypeQueueMemberSchema,
  type PrincipalTypeQueueMember,
} from "./principal-type-queue-member.js";

export type QueueMember = {
  /** The farm ID. */
  farmId: string;
  /** The queue ID. */
  queueId: string;
  /** The principal ID of the queue member. */
  principalId: string;
  /** The principal type of the queue member. */
  principalType: PrincipalTypeQueueMember;
  /** The identity store ID. */
  identityStoreId: string;
  /** The queue member's membership level. */
  membershipLevel: MembershipLevelQueueMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueMemberSchema: Schema<QueueMember> = s.object<QueueMember>(
  {
    farmId: s.string(),
    queueId: s.string(),
    principalId: s.string(),
    principalType: principalTypeQueueMemberSchema,
    identityStoreId: s.string(),
    membershipLevel: membershipLevelQueueMemberSchema,
  },
  { additionalProperties: s.json() },
);
