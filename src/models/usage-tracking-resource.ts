import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type UsageTrackingResource = {
  /** The queue ID. */
  queueId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageTrackingResourceSchema: Schema<UsageTrackingResource> = s.object<UsageTrackingResource>(
  {
    queueId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
