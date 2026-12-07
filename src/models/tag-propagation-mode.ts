import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tag propagation mode for the customer managed fleet. */
export const TagPropagationMode = {
  NoPropagation: "NO_PROPAGATION",
  PropagateTagsToWorkersAtLaunch: "PROPAGATE_TAGS_TO_WORKERS_AT_LAUNCH",
} as const;
export type TagPropagationMode = (typeof TagPropagationMode)[keyof typeof TagPropagationMode] | (string & {});

export const tagPropagationModeSchema: EnumSchema<TagPropagationMode> =
  s.enumOf<TagPropagationMode>(TagPropagationMode);
