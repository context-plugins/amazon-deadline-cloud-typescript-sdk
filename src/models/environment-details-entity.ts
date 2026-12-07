import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentDetailsEntity = {
  /** The job ID. */
  jobId: string;
  /** The environment ID. */
  environmentId: string;
  /** The schema version in the environment. */
  schemaVersion: string;
  /** The template used for the environment. */
  template: Record<string, unknown>;
  /**
   * The Open Job Description extensions that the environment uses. This value is used by the worker
   * agent.
   */
  extensions?: string[];
  /**
   * The resolved symbol table for the environment's expressions, serialized as JSON. This value is
   * used by the worker agent.
   */
  resolvedSymbolTable?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentDetailsEntitySchema: Schema<EnvironmentDetailsEntity> =
  s.object<EnvironmentDetailsEntity>(
    {
      jobId: s.string(),
      environmentId: s.string(),
      schemaVersion: s.string(),
      template: s.record(s.string(), s.unknown()),
      extensions: s.optional(s.array(s.string())),
      resolvedSymbolTable: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
