export const ITEM_CATALOG = {
  rustySword: {
    id: "rustySword",
    name: "Rusty Sword",
    slot: "rightHand",
    cost: 20,
    stats: {
      attack: 4,
    },
  },
  buckler: {
    id: "buckler",
    name: "Buckler",
    slot: "leftHand",
    cost: 15,
    stats: {
      defense: 2,
    },
  },
  quiltedArmor: {
    id: "quiltedArmor",
    name: "Quilted Armor",
    slot: "armor",
    cost: 25,
    stats: {
      defense: 4,
      health: 6,
    },
  },
};

export const PASSIVE_ABILITY_CATALOG = {
  tough: {
    id: "tough",
    name: "Tough",
    cost: 10,
    stats: {
      health: 8,
    },
  },
  disciplined: {
    id: "disciplined",
    name: "Disciplined",
    cost: 8,
    stats: {
      morale: 5,
    },
  },
};

export const ACTION_ABILITY_CATALOG = {
  brace: {
    id: "brace",
    name: "Brace",
    key: "q",
    cost: 12,
    effect: "Gain temporary defense during resolution.",
  },
  push: {
    id: "push",
    name: "Push",
    key: "w",
    cost: 14,
    effect: "Force a nearby enemy to reposition.",
  },
};
