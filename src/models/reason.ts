import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A string that describes the reason the quota was exceeded. */
export const Reason = {
  ServiceQuotaExceededException: "SERVICE_QUOTA_EXCEEDED_EXCEPTION",
  KmsKeyLimitExceeded: "KMS_KEY_LIMIT_EXCEEDED",
  DependencyLimitExceeded: "DEPENDENCY_LIMIT_EXCEEDED",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
