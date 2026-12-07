import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPropertiesRequestSchema, type HostPropertiesRequest } from "./host-properties-request.js";

export type FarmsFleetsWorkers20231012Request = {
  hostProperties?: HostPropertiesRequest;
  /**
   * Each tag consists of a tag key and a tag value. Tag keys and values are both required, but tag
   * values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsFleetsWorkers20231012RequestSchema: Schema<FarmsFleetsWorkers20231012Request> =
  s.object<FarmsFleetsWorkers20231012Request>(
    {
      hostProperties: s.optional(s.lazy(() => hostPropertiesRequestSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
