import color_palettes from "./gen/color_palettes.json";

export const paletteEntries = color_palettes;

export type PaletteKey = keyof typeof paletteEntries;

export type PaletteOption<K extends PaletteKey> =
  keyof (typeof paletteEntries)[K];
