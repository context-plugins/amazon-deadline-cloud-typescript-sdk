import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status with which the session started. */
export const TargetLifecycleStatusAwsDeadlineCloudSessionsApi = {
  Ended: "ENDED",
} as const;
export type TargetLifecycleStatusAwsDeadlineCloudSessionsApi =
  | (typeof TargetLifecycleStatusAwsDeadlineCloudSessionsApi)[keyof typeof TargetLifecycleStatusAwsDeadlineCloudSessionsApi]
  | (string & {});

export const targetLifecycleStatusAwsDeadlineCloudSessionsApiSchema: EnumSchema<TargetLifecycleStatusAwsDeadlineCloudSessionsApi> =
  s.enumOf<TargetLifecycleStatusAwsDeadlineCloudSessionsApi>(
    TargetLifecycleStatusAwsDeadlineCloudSessionsApi,
  );
