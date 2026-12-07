import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFleetResponse = {
  /** The fleet ID. */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetResponseSchema: Schema<CreateFleetResponse> = s.object<CreateFleetResponse>(
  {
    fleetId: s.string(),
  },
  { additionalProperties: s.json() },
);
