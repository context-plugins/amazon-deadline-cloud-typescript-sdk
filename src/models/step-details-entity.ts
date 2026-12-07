import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepDetailsEntity = {
  /** The job ID. */
  jobId: string;
  /** The step ID. */
  stepId: string;
  /** The schema version for a step template. */
  schemaVersion: string;
  /** The template for a step. */
  template: Record<string, unknown>;
  /** The dependencies for a step. */
  dependencies: string[];
  /**
   * The Open Job Description extensions that the step uses. This value is used by the worker agent.
   */
  extensions?: string[];
  /**
   * The resolved symbol table for the step's expressions, serialized as JSON. This value is used by
   * the worker agent.
   */
  resolvedSymbolTable?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepDetailsEntitySchema: Schema<StepDetailsEntity> = s.object<StepDetailsEntity>(
  {
    jobId: s.string(),
    stepId: s.string(),
    schemaVersion: s.string(),
    template: s.record(s.string(), s.unknown()),
    dependencies: s.array(s.string()),
    extensions: s.optional(s.array(s.string())),
    resolvedSymbolTable: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
