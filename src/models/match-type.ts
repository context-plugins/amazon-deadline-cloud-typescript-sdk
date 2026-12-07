import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how Deadline Cloud matches your search term in the results. If you don't specify a
 * matchType the default is FUZZY_MATCH. FUZZY_MATCH - Matches if a portion of the search term is
 * found in the result. CONTAINS - Matches if the exact search term is contained in the result.
 */
export const MatchType = {
  FuzzyMatch: "FUZZY_MATCH",
  Contains: "CONTAINS",
} as const;
export type MatchType = (typeof MatchType)[keyof typeof MatchType] | (string & {});

export const matchTypeSchema: EnumSchema<MatchType> = s.enumOf<MatchType>(MatchType);
