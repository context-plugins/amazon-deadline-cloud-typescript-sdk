import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A string that describes the reason the quota was exceeded. */
export const ReasonServicequotaexceededexception = {
  ServiceQuotaExceededException: "SERVICE_QUOTA_EXCEEDED_EXCEPTION",
  KmsKeyLimitExceeded: "KMS_KEY_LIMIT_EXCEEDED",
  DependencyLimitExceeded: "DEPENDENCY_LIMIT_EXCEEDED",
} as const;
export type ReasonServicequotaexceededexception =
  | (typeof ReasonServicequotaexceededexception)[keyof typeof ReasonServicequotaexceededexception]
  | (string & {});

export const reasonServicequotaexceededexceptionSchema: EnumSchema<ReasonServicequotaexceededexception> =
  s.enumOf<ReasonServicequotaexceededexception>(ReasonServicequotaexceededexception);
