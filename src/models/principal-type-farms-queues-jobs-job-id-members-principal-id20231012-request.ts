import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The member's principal type to associate with the job. */
export const PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request =
  | (typeof PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request)[keyof typeof PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request]
  | (string & {});

export const principalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema: EnumSchema<PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request> =
  s.enumOf<PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request>(
    PrincipalTypeFarmsQueuesJobsJobIdMembersPrincipalId20231012Request,
  );
