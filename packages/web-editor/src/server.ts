import type { AssetData, ErrorData } from "@flyskypie/biomes-galois-core/interface/types/data";
import * as l from "@flyskypie/biomes-aql-utils";

export type NamedQuery = l.Asset & { name: string };
export type AssetQuery = l.Asset | NamedQuery;

export type BuildAssetFn = <T extends AssetData>(
  query: AssetQuery
) => Promise<T | ErrorData>;
