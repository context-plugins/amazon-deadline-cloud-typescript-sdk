import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal type of the job member. */
export const PrincipalTypeJobMember = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeJobMember =
  | (typeof PrincipalTypeJobMember)[keyof typeof PrincipalTypeJobMember]
  | (string & {});

export const principalTypeJobMemberSchema: EnumSchema<PrincipalTypeJobMember> =
  s.enumOf<PrincipalTypeJobMember>(PrincipalTypeJobMember);
