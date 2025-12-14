import type * as l from "@flyskypie/biomes-aql-utils";
import { assert } from "chai";

import * as audio from "./audio";
import * as blocks from "./blocks";
import * as color_palettes from "./color_palettes";
import * as florae from "./florae";
import * as gaia from "./gaia";
import * as glass from "./glass";
import * as groups from "./groups";
import * as icons from "./icons";
import * as items from "./items";
import * as mapping from "./mapping";
import * as npcs from "./npcs";
import * as placeable_groups from "./placeable_groups";
import * as placeables from "./placeables";
import * as scenes from "./scenes";
import * as shapers from "./shapers";
import * as shapes from "./shapes";
import * as terrain from "./terrain";
import * as textures from "./textures";
import * as water from "./water";
import * as wearables from "./wearables";

const assets = new Map<string, l.GeneralNode<string>>();

// Assemble all assets together.
[
  placeable_groups,
  audio,
  blocks,
  color_palettes,
  florae,
  gaia,
  groups,
  icons,
  items,
  mapping,
  npcs,
  placeables,
  scenes,
  shapes,
  shapers,
  terrain,
  textures,
  water,
  wearables,
  glass,
].forEach((x) => {
  Object.entries(x.getAssets()).forEach(([key, val]) => {
    assets.set(key, val);
  });
});

export function allAssets() {
  return Array.from(assets.entries()).sort();
}

export function hasAsset(key: string) {
  return assets.has(key);
}

export function matchingAssets(keyRe: RegExp) {
  return Array.from(assets.entries()).filter(([k, _]) => k.match(keyRe));
}

export function getAsset<T extends string>(key: string): l.GeneralNode<T> {
  assert.ok(assets.has(key), "Attempt to get non-existent asset");
  return assets.get(key)! as l.GeneralNode<T>;
}
