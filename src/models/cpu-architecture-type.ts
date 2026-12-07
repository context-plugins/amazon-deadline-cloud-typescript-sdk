import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CPU architecture type for the customer managed worker capabilities. */
export const CpuArchitectureType = {
  X8664: "x86_64",
  Arm64: "arm64",
} as const;
export type CpuArchitectureType =
  | (typeof CpuArchitectureType)[keyof typeof CpuArchitectureType]
  | (string & {});

export const cpuArchitectureTypeSchema: EnumSchema<CpuArchitectureType> =
  s.enumOf<CpuArchitectureType>(CpuArchitectureType);
