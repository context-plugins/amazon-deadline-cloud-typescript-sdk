import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStorageProfileResponse = {
  /** The storage profile ID. */
  storageProfileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStorageProfileResponseSchema: Schema<CreateStorageProfileResponse> =
  s.object<CreateStorageProfileResponse>(
    {
      storageProfileId: s.string(),
    },
    { additionalProperties: s.json() },
  );
