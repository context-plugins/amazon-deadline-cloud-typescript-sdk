import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the chip used by the GPU accelerator. The available GPU accelerators are: t4 - NVIDIA
 * T4 Tensor Core GPU (16 GiB memory) a10g - NVIDIA A10G Tensor Core GPU (24 GiB memory) l4 - NVIDIA
 * L4 Tensor Core GPU (24 GiB memory) l40s - NVIDIA L40S Tensor Core GPU (48 GiB memory)
 * rtx-pro-server-6000 - NVIDIA RTX PRO Server 6000 GPU (96 GiB memory)
 */
export const Name = {
  T4: "t4",
  A10G: "a10g",
  L4: "l4",
  L40S: "l40s",
  RtxProServer6000: "rtx-pro-server-6000",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
