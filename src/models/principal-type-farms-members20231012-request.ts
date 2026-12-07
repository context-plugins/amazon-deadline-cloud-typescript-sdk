import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The principal type of the member to associate with the farm. */
export const PrincipalTypeFarmsMembers20231012Request = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeFarmsMembers20231012Request =
  | (typeof PrincipalTypeFarmsMembers20231012Request)[keyof typeof PrincipalTypeFarmsMembers20231012Request]
  | (string & {});

export const principalTypeFarmsMembers20231012RequestSchema: EnumSchema<PrincipalTypeFarmsMembers20231012Request> =
  s.enumOf<PrincipalTypeFarmsMembers20231012Request>(PrincipalTypeFarmsMembers20231012Request);
