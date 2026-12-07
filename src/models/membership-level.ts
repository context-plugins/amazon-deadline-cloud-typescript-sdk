import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The farm member's membership level. */
export const MembershipLevel = {
  Viewer: "VIEWER",
  Contributor: "CONTRIBUTOR",
  Owner: "OWNER",
  Manager: "MANAGER",
} as const;
export type MembershipLevel = (typeof MembershipLevel)[keyof typeof MembershipLevel] | (string & {});

export const membershipLevelSchema: EnumSchema<MembershipLevel> = s.enumOf<MembershipLevel>(MembershipLevel);
