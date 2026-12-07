import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserJobsFirst = {
  /** The user's ID. */
  userIdentityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userJobsFirstSchema: Schema<UserJobsFirst> = s.object<UserJobsFirst>(
  {
    userIdentityId: s.string(),
  },
  { additionalProperties: s.json() },
);
