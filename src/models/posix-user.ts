import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PosixUser = {
  /** The name of the POSIX user. */
  user: string;
  /** The name of the POSIX user's group. */
  group: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const posixUserSchema: Schema<PosixUser> = s.object<PosixUser>(
  {
    user: s.string(),
    group: s.string(),
  },
  { additionalProperties: s.json() },
);
