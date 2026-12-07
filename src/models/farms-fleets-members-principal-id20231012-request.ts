import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelFarmsFleetsMembersPrincipalId20231012RequestSchema,
  type MembershipLevelFarmsFleetsMembersPrincipalId20231012Request,
} from "./membership-level-farms-fleets-members-principal-id20231012-request.js";
import {
  principalTypeFarmsFleetsMembersPrincipalId20231012RequestSchema,
  type PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request,
} from "./principal-type-farms-fleets-members-principal-id20231012-request.js";

export type FarmsFleetsMembersPrincipalId20231012Request = {
  /** The member's principal type to associate with the fleet. */
  principalType: PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request;
  /** The member's identity store ID to associate with the fleet. */
  identityStoreId: string;
  /** The principal's membership level for the associated fleet. */
  membershipLevel: MembershipLevelFarmsFleetsMembersPrincipalId20231012Request;
  /**
   * The Region of the IAM Identity Center instance. If not provided, the service defaults to the
   * Region of the farm.
   */
  identityCenterRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsFleetsMembersPrincipalId20231012RequestSchema: Schema<FarmsFleetsMembersPrincipalId20231012Request> =
  s.object<FarmsFleetsMembersPrincipalId20231012Request>(
    {
      principalType: principalTypeFarmsFleetsMembersPrincipalId20231012RequestSchema,
      identityStoreId: s.string(),
      membershipLevel: membershipLevelFarmsFleetsMembersPrincipalId20231012RequestSchema,
      identityCenterRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
