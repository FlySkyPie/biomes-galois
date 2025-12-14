export const RobotWearableSlotIds = ["chip"] as const;

export const CharacterWearableSlotIds = [
  "head",
  "hair",
  "hair_with_hat",
  "hat",
  "bottoms",
  "face",
  "top",
  "neck",
  "outerwear",
  "ears",
  "hands",
  "feet",
  "robot",
] as const;
export type CharacterWearableSlot = (typeof CharacterWearableSlotIds)[number];
