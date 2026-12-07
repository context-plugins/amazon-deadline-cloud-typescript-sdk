import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workerSessionSummarySchema, type WorkerSessionSummary } from "./worker-session-summary.js";

export type ListSessionsForWorkerResponse = {
  /** The sessions in the response. */
  sessions: WorkerSessionSummary[];
  /** The token for the next set of results, or null to start from the beginning. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSessionsForWorkerResponseSchema: Schema<ListSessionsForWorkerResponse> =
  s.object<ListSessionsForWorkerResponse>(
    {
      sessions: s.array(s.lazy(() => workerSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
