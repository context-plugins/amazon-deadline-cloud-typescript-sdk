import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLicenseEndpointResponse = {
  /** The license endpoint ID. */
  licenseEndpointId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseEndpointResponseSchema: Schema<CreateLicenseEndpointResponse> =
  s.object<CreateLicenseEndpointResponse>(
    {
      licenseEndpointId: s.string(),
    },
    { additionalProperties: s.json() },
  );
