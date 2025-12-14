/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */

import type {
  AssetData,
  ErrorData,
} from '@flyskypie/biomes-galois-core/interface/types/data';
import * as l from '@flyskypie/biomes-aql-utils';

export type NamedQuery = l.Asset & { name: string };
export type AssetQuery = l.Asset | NamedQuery;

export type BuildAssetFn = <T extends AssetData>(
  query: AssetQuery,
) => Promise<T | ErrorData>;

export interface AssetServer {
  build: BuildAssetFn;
  stop(): Promise<void>;
}

export async function buildBatch<
  S extends AssetData,
  T extends keyof l.AssetTypes,
>(buildAssetFn: BuildAssetFn, assets: l.GeneralNode<T>[]) {
  return buildAssetFn<S[]>(l.makeDerived('List', 'List', assets));
}

export async function buildMap<
  S extends AssetData,
  T extends keyof l.AssetTypes,
>(buildAssetFn: BuildAssetFn, assets: Iterable<[string, l.GeneralNode<T>]>) {
  return buildAssetFn<S[]>(
    l.makeDerived(
      'List',
      'List',
      Array.from(assets).map(([key, val]) =>
        l.makeDerived('Tuple', 'Tuple', [l.toStr(key), val]),
      ),
    ),
  );
}

function isNamedQuery(query: AssetQuery): query is NamedQuery {
  return Object.hasOwn(query, 'name');
}

export function serializeQuery(query: AssetQuery): string {
  if (isNamedQuery(query)) {
    // HACK: The below is a temporary hack to ensure that the program is will
    // hash differently depending on its name by adding a no-op string node.
    const program = l.toProgram(query);
    const last = program.pop();
    return JSON.stringify([
      ...program,
      ...l.toProgram(l.toStr(query.name)),
      last,
    ]);
  } else {
    return l.serialize(query);
  }
}

export function parseBuildResult(result: Buffer): AssetData | ErrorData {
  try {
    const data = JSON.parse(result.toString());
    if ((data as ErrorData).kind == 'Error') {
      console.log('Exception occurred during build:');
      console.log(data.info.join(''));
    }
    return data;
  } catch (_: unknown) {
    console.error('Error parsing JSON');
    console.error(result.toString());
    return {
      kind: 'Error',
      info: [result.toString()],
    };
  }
}
