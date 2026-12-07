import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WindowsUser = {
  /** The user. */
  user: string;
  /** The password ARN for the Windows user. */
  passwordArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const windowsUserSchema: Schema<WindowsUser> = s.object<WindowsUser>(
  {
    user: s.string(),
    passwordArn: s.string(),
  },
  { additionalProperties: s.json() },
);
