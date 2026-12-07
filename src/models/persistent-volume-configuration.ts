import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersistentVolumeConfiguration = {
  /** The persistent volume size in GiB. The default is 250. */
  sizeGiB?: number;
  /** The IOPS per persistent volume. The default is 3000. */
  iops?: number;
  /** The throughput per persistent volume in MiB. The default is 125. */
  throughputMiB?: number;
  /** The file system path where the persistent volume is mounted on the worker instance. */
  mountPath: string;
  /**
   * The number of hours a persistent volume can remain unused before it is deleted. The default is
   * 12.
   */
  lastUsedTtlHours?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const persistentVolumeConfigurationSchema: Schema<PersistentVolumeConfiguration> =
  s.object<PersistentVolumeConfiguration>(
    {
      sizeGiB: s.optional(s.int()),
      iops: s.optional(s.int()),
      throughputMiB: s.optional(s.int()),
      mountPath: s.string(),
      lastUsedTtlHours: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
