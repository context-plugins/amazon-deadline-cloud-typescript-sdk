import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2EbsVolume = {
  /** The EBS volume size in GiB. */
  sizeGiB?: number;
  /** The IOPS per volume. */
  iops?: number;
  /** The throughput per volume in MiB. */
  throughputMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2EbsVolumeSchema: Schema<Ec2EbsVolume> = s.object<Ec2EbsVolume>(
  {
    sizeGiB: s.optional(s.int()),
    iops: s.optional(s.int()),
    throughputMiB: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
