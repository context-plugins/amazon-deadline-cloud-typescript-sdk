import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { posixUserSchema, type PosixUser } from "./posix-user.js";
import { runAsSchema, type RunAs } from "./run-as.js";
import { windowsUserSchema, type WindowsUser } from "./windows-user.js";

export type JobRunAsUser = {
  posix?: PosixUser;
  windows?: WindowsUser;
  /**
   * Specifies whether the job should run using the queue's system user or if the job should run
   * using the worker agent system user.
   */
  runAs: RunAs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunAsUserSchema: Schema<JobRunAsUser> = s.object<JobRunAsUser>(
  {
    posix: s.optional(s.lazy(() => posixUserSchema)),
    windows: s.optional(s.lazy(() => windowsUserSchema)),
    runAs: runAsSchema,
  },
  { additionalProperties: s.json() },
);
