import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipLevelFarmsMembers20231012RequestSchema,
  type MembershipLevelFarmsMembers20231012Request,
} from "./membership-level-farms-members20231012-request.js";
import {
  principalTypeFarmsMembers20231012RequestSchema,
  type PrincipalTypeFarmsMembers20231012Request,
} from "./principal-type-farms-members20231012-request.js";

export type FarmsMembers20231012Request = {
  /** The principal type of the member to associate with the farm. */
  principalType: PrincipalTypeFarmsMembers20231012Request;
  /** The identity store ID of the member to associate with the farm. */
  identityStoreId: string;
  /** The principal's membership level for the associated farm. */
  membershipLevel: MembershipLevelFarmsMembers20231012Request;
  /**
   * The Region of the IAM Identity Center instance. If not provided, the service defaults to the
   * Region of the farm.
   */
  identityCenterRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsMembers20231012RequestSchema: Schema<FarmsMembers20231012Request> =
  s.object<FarmsMembers20231012Request>(
    {
      principalType: principalTypeFarmsMembers20231012RequestSchema,
      identityStoreId: s.string(),
      membershipLevel: membershipLevelFarmsMembers20231012RequestSchema,
      identityCenterRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
