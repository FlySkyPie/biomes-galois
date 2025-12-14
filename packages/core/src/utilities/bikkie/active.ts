import { Biscuit } from "./schema/attributes";


const biomesBiscuitSymbol = Symbol.for("biomesBiscuitSymbol");
export function isBiscuit(value: any): value is Biscuit {
  return value && value[biomesBiscuitSymbol];
}