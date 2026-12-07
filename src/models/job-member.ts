import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelJobMemberSchema,
  type MembershipLevelJobMember,
} from "./membership-level-job-member.js";
import { principalTypeJobMemberSchema, type PrincipalTypeJobMember } from "./principal-type-job-member.js";

export type JobMember = {
  /** The farm ID. */
  farmId: string;
  /** The queue ID. */
  queueId: string;
  /** The job ID. */
  jobId: string;
  /** The principal ID of the job member. */
  principalId: string;
  /** The principal type of the job member. */
  principalType: PrincipalTypeJobMember;
  /** The identity store ID. */
  identityStoreId: string;
  /** The job member's membership level. */
  membershipLevel: MembershipLevelJobMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobMemberSchema: Schema<JobMember> = s.object<JobMember>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    principalId: s.string(),
    principalType: principalTypeJobMemberSchema,
    identityStoreId: s.string(),
    membershipLevel: membershipLevelJobMemberSchema,
  },
  { additionalProperties: s.json() },
);
