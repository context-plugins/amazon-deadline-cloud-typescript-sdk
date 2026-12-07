import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostConfigurationSchema, type HostConfiguration } from "./host-configuration.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";

export type UpdateWorkerResponse = {
  log?: LogConfiguration;
  hostConfiguration?: HostConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkerResponseSchema: Schema<UpdateWorkerResponse> = s.object<UpdateWorkerResponse>(
  {
    log: s.optional(s.lazy(() => logConfigurationSchema)),
    hostConfiguration: s.optional(s.lazy(() => hostConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
