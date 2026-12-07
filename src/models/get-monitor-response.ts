import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMonitorResponse = {
  /** The unique identifier for the monitor. */
  monitorId: string;
  /**
   * The name used to identify the monitor on the Deadline Cloud console. This field can store any
   * content. Escape or encode this content before displaying it on a webpage or any other system
   * that might interpret the content of this field.
   */
  displayName: string;
  /**
   * The subdomain used for the monitor URL. The full URL of the monitor is
   * subdomain.Region.deadlinecloud.amazonaws.com.
   */
  subdomain: string;
  /**
   * The complete URL of the monitor. The full URL of the monitor is
   * subdomain.Region.deadlinecloud.amazonaws.com.
   */
  url: string;
  /**
   * The Amazon Resource Name of the IAM role for the monitor. Users of the monitor use this role to
   * access Deadline Cloud resources.
   */
  roleArn: string;
  /**
   * The Amazon Resource Name of the IAM Identity Center instance responsible for authenticating
   * monitor users.
   */
  identityCenterInstanceArn: string;
  /** The Region where IAM Identity Center is enabled. */
  identityCenterRegion?: string;
  /**
   * The Amazon Resource Name that the IAM Identity Center assigned to the monitor when it was
   * created.
   */
  identityCenterApplicationArn: string;
  /** The UNIX timestamp of the date and time that the monitor was created. */
  createdAt: Date;
  /** The user name of the person that created the monitor. */
  createdBy: string;
  /** The UNIX timestamp of the last date and time that the monitor was updated. */
  updatedAt?: Date;
  /** The user name of the person that last updated the monitor. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMonitorResponseSchema: Schema<GetMonitorResponse> = s.object<GetMonitorResponse>(
  {
    monitorId: s.string(),
    displayName: s.string(),
    subdomain: s.string(),
    url: s.string(),
    roleArn: s.string(),
    identityCenterInstanceArn: s.string(),
    identityCenterRegion: s.optional(s.string()),
    identityCenterApplicationArn: s.string(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
