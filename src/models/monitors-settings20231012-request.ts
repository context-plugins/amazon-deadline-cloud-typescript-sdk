import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MonitorsSettings20231012Request = {
  /**
   * The monitor settings to update as key-value pairs. Keys present in the request are upserted;
   * keys absent are left unchanged. Send an empty string value to delete a key.
   */
  settings: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorsSettings20231012RequestSchema: Schema<MonitorsSettings20231012Request> =
  s.object<MonitorsSettings20231012Request>(
    {
      settings: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
