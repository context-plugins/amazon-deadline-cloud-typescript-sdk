import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Monitors20231012Request = {
  /**
   * The name that you give the monitor that is displayed in the Deadline Cloud console. This field
   * can store any content. Escape or encode this content before displaying it on a webpage or any
   * other system that might interpret the content of this field.
   */
  displayName: string;
  /**
   * The Amazon Resource Name of the IAM Identity Center instance that authenticates monitor users.
   */
  identityCenterInstanceArn: string;
  /**
   * The Region where IAM Identity Center is enabled. Required when IAM Identity Center is in a
   * different Region than the monitor.
   */
  identityCenterRegion?: string;
  /**
   * The subdomain to use when creating the monitor URL. The full URL of the monitor is
   * subdomain.Region.deadlinecloud.amazonaws.com.
   */
  subdomain: string;
  /**
   * The Amazon Resource Name of the IAM role that the monitor uses to connect to Deadline Cloud.
   * Every user that signs in to the monitor using IAM Identity Center uses this role to access
   * Deadline Cloud resources.
   */
  roleArn: string;
  /**
   * The tags to add to your monitor. Each tag consists of a tag key and a tag value. Tag keys and
   * values are both required, but tag values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitors20231012RequestSchema: Schema<Monitors20231012Request> =
  s.object<Monitors20231012Request>(
    {
      displayName: s.string(),
      identityCenterInstanceArn: s.string(),
      identityCenterRegion: s.optional(s.string()),
      subdomain: s.string(),
      roleArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
