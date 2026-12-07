import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { membershipLevelSchema, type MembershipLevel } from "./membership-level.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";

export type FarmMember = {
  /** The farm ID of the farm member. */
  farmId: string;
  /** The principal ID of the farm member. */
  principalId: string;
  /** The principal type of the farm member. */
  principalType: PrincipalType;
  /** The identity store ID of the farm member. */
  identityStoreId: string;
  /** The farm member's membership level. */
  membershipLevel: MembershipLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmMemberSchema: Schema<FarmMember> = s.object<FarmMember>(
  {
    farmId: s.string(),
    principalId: s.string(),
    principalType: principalTypeSchema,
    identityStoreId: s.string(),
    membershipLevel: membershipLevelSchema,
  },
  { additionalProperties: s.json() },
);
