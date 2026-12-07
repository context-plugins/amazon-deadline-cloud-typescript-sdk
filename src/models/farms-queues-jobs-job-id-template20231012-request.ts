import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type FarmsQueuesJobsJobIdTemplate20231012Request = {
  targetS3Location: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobsJobIdTemplate20231012RequestSchema: Schema<FarmsQueuesJobsJobIdTemplate20231012Request> =
  s.object<FarmsQueuesJobsJobIdTemplate20231012Request>(
    {
      targetS3Location: s3LocationSchema,
    },
    { additionalProperties: s.json() },
  );
