import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SchedulingMinPriorityOverride = {
  alwaysScheduleLast?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulingMinPriorityOverrideSchema: Schema<SchedulingMinPriorityOverride> =
  s.object<SchedulingMinPriorityOverride>(
    {
      alwaysScheduleLast: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
