import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Monitors20231012RequestUpdateMonitor = {
  /** The new value of the subdomain to use when forming the monitor URL. */
  subdomain?: string;
  /**
   * The new value to use for the monitor's display name. This field can store any content. Escape
   * or encode this content before displaying it on a webpage or any other system that might
   * interpret the content of this field.
   */
  displayName?: string;
  /** The Amazon Resource Name of the new IAM role to use with the monitor. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitors20231012RequestUpdateMonitorSchema: Schema<Monitors20231012RequestUpdateMonitor> =
  s.object<Monitors20231012RequestUpdateMonitor>(
    {
      subdomain: s.optional(s.string()),
      displayName: s.optional(s.string()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
