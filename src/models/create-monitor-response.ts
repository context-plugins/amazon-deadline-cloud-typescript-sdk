import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMonitorResponse = {
  /** The unique identifier of the monitor. */
  monitorId: string;
  /** The Amazon Resource Name that IAM Identity Center assigns to the monitor. */
  identityCenterApplicationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMonitorResponseSchema: Schema<CreateMonitorResponse> = s.object<CreateMonitorResponse>(
  {
    monitorId: s.string(),
    identityCenterApplicationArn: s.string(),
  },
  { additionalProperties: s.json() },
);
