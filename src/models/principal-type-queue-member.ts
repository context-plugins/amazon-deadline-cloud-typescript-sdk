import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal type of the queue member. */
export const PrincipalTypeQueueMember = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeQueueMember =
  | (typeof PrincipalTypeQueueMember)[keyof typeof PrincipalTypeQueueMember]
  | (string & {});

export const principalTypeQueueMemberSchema: EnumSchema<PrincipalTypeQueueMember> =
  s.enumOf<PrincipalTypeQueueMember>(PrincipalTypeQueueMember);
