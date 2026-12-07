import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal type of the fleet member. */
export const PrincipalTypeFleetMember = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeFleetMember =
  | (typeof PrincipalTypeFleetMember)[keyof typeof PrincipalTypeFleetMember]
  | (string & {});

export const principalTypeFleetMemberSchema: EnumSchema<PrincipalTypeFleetMember> =
  s.enumOf<PrincipalTypeFleetMember>(PrincipalTypeFleetMember);
