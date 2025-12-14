import * as l from "@flyskypie/biomes-aql-utils";

import { blockIndex } from "./blocks";
import { floraIndex } from "./florae";
import { glassIndex } from "./glass";
import { shapeIndex } from "./shapes";

export const groupIndex = l.ToGroupIndex(
  blockIndex,
  shapeIndex,
  floraIndex,
  glassIndex
);

export function getAssets(): Record<string, l.Asset> {
  return {
    "indices/groups": groupIndex,
  };
}
