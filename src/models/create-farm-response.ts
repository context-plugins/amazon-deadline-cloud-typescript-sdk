import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFarmResponse = {
  /** The farm ID. */
  farmId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFarmResponseSchema: Schema<CreateFarmResponse> = s.object<CreateFarmResponse>(
  {
    farmId: s.string(),
  },
  { additionalProperties: s.json() },
);
