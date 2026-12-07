import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsDeadlineCloudFleetsApiSchema,
  type TypeAwsDeadlineCloudFleetsApi,
} from "./type-aws-deadline-cloud-fleets-api.js";

export type ServiceManagedEc2InstanceMarketOptions = {
  /** The Amazon EC2 instance type. */
  type: TypeAwsDeadlineCloudFleetsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceManagedEc2InstanceMarketOptionsSchema: Schema<ServiceManagedEc2InstanceMarketOptions> =
  s.object<ServiceManagedEc2InstanceMarketOptions>(
    {
      type: typeAwsDeadlineCloudFleetsApiSchema,
    },
    { additionalProperties: s.json() },
  );
