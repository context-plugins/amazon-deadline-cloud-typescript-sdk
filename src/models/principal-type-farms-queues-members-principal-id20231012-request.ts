import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The member's principal type to associate with the queue. */
export const PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request =
  | (typeof PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request)[keyof typeof PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request]
  | (string & {});

export const principalTypeFarmsQueuesMembersPrincipalId20231012RequestSchema: EnumSchema<PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request> =
  s.enumOf<PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request>(
    PrincipalTypeFarmsQueuesMembersPrincipalId20231012Request,
  );
