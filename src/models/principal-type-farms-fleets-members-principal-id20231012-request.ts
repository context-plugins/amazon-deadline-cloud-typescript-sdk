import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The member's principal type to associate with the fleet. */
export const PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request =
  | (typeof PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request)[keyof typeof PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request]
  | (string & {});

export const principalTypeFarmsFleetsMembersPrincipalId20231012RequestSchema: EnumSchema<PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request> =
  s.enumOf<PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request>(
    PrincipalTypeFarmsFleetsMembersPrincipalId20231012Request,
  );
