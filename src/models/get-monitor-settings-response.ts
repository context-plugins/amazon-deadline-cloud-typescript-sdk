import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMonitorSettingsResponse = {
  /** The monitor settings as key-value pairs. */
  settings: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMonitorSettingsResponseSchema: Schema<GetMonitorSettingsResponse> =
  s.object<GetMonitorSettingsResponse>(
    {
      settings: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
