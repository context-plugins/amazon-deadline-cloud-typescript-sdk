import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system (OS) for the storage profile. */
export const OsFamilyGetStorageProfileResponse = {
  Windows: "WINDOWS",
  Linux: "LINUX",
  Macos: "MACOS",
} as const;
export type OsFamilyGetStorageProfileResponse =
  | (typeof OsFamilyGetStorageProfileResponse)[keyof typeof OsFamilyGetStorageProfileResponse]
  | (string & {});

export const osFamilyGetStorageProfileResponseSchema: EnumSchema<OsFamilyGetStorageProfileResponse> =
  s.enumOf<OsFamilyGetStorageProfileResponse>(OsFamilyGetStorageProfileResponse);
