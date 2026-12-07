import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentEnterSessionActionDefinitionSummary = {
  /** The environment ID. */
  environmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentEnterSessionActionDefinitionSummarySchema: Schema<EnvironmentEnterSessionActionDefinitionSummary> =
  s.object<EnvironmentEnterSessionActionDefinitionSummary>(
    {
      environmentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
