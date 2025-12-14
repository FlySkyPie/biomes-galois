import { isBiscuit } from "../bikkie/active";
import { BiomesId } from "../ids";
import { RawItem } from "./raw_item";
import { biomesItemSymbol } from "./zod_symbols";


export type ItemPayload = Record<number, any>;

export type Item = {
    readonly id: BiomesId;
    readonly payload?: ItemPayload | undefined;
} & Record<string, unknown>;


function prepareItem(item: RawItem & { [biomesItemSymbol]?: boolean }): Item {
  if (item[biomesItemSymbol]) {
    return item as Item;
  } else if (isBiscuit(item)) {
    // Avoid recursive prototype chains.
    item = { id: item.id };
  }
  const prototype: any = {
    [biomesItemSymbol]: true,
    prepareForZrpc: () => ({
      id: item.id,
      payload: item.payload,
    }),
  };
  if (item.payload) {
    let isEmpty = true;
    for (const rawId in item.payload) {
      isEmpty = false;
      const id = parseInt(rawId);
      const attribute = attribs.byId.get(id);
      if (attribute) {
        prototype[attribute.name] = item["payload"][id];
      }
    }
    if (isEmpty) {
      delete item.payload;
    }
  }
//   const biscuit = getBiscuit(item.id);
//   if (biscuit) {
//     Object.setPrototypeOf(prototype, biscuit);
//   }
  Object.setPrototypeOf(item, prototype);
  return item as Item;
}


export function anItem(rawItem: undefined): undefined;
export function anItem(rawItem: Readonly<RawItem>): Item;
export function anItem(rawItem?: Readonly<RawItem>): Item | undefined;
export function anItem(id: BiomesId, payload?: ItemPayload | undefined): Item;
export function anItem(
  id?: BiomesId,
  payload?: ItemPayload | undefined
): Item | undefined;
export function anItem(
  id?: BiomesId | Readonly<RawItem>,
  payload?: ItemPayload | undefined
): Item | undefined {
  return id !== undefined
    ? prepareItem(typeof id === "number" ? { id, payload } : id)
    : undefined;
}