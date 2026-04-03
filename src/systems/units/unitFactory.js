import {
  ACTION_ABILITY_CATALOG,
  ITEM_CATALOG,
  PASSIVE_ABILITY_CATALOG,
} from "./catalog.js";

export function decodeSoldierTemplate(template) {
  const items = template.items.map((itemId) => ITEM_CATALOG[itemId]);
  const passiveAbilities = template.passiveAbilities.map(
    (abilityId) => PASSIVE_ABILITY_CATALOG[abilityId],
  );
  const actionAbilities = template.actionAbilities.map(
    (abilityId) => ACTION_ABILITY_CATALOG[abilityId],
  );

  const stats = {
    attack: 4,
    defense: 4,
    health: 20,
    morale: 10,
  };

  let totalCost = 0;

  for (const item of items) {
    totalCost += item.cost;
    applyStats(stats, item.stats);
  }

  for (const ability of passiveAbilities) {
    totalCost += ability.cost;
    applyStats(stats, ability.stats);
  }

  for (const ability of actionAbilities) {
    totalCost += ability.cost;
  }

  return {
    id: template.id,
    name: template.name,
    cost: totalCost,
    equipment: {
      leftHand: items.find((item) => item.slot === "leftHand") ?? null,
      rightHand: items.find((item) => item.slot === "rightHand") ?? null,
      armor: items.find((item) => item.slot === "armor") ?? null,
    },
    passiveAbilities,
    actionAbilities,
    stats,
  };
}

export function createInitialRoster() {
  return [
    {
      template: decodeSoldierTemplate({
        id: "militia-spearman",
        name: "Militia Spearman",
        items: ["buckler", "rustySword", "quiltedArmor"],
        passiveAbilities: ["tough"],
        actionAbilities: ["brace"],
      }),
      count: 6,
    },
  ];
}

function applyStats(baseStats, bonusStats) {
  for (const [key, value] of Object.entries(bonusStats)) {
    baseStats[key] = (baseStats[key] ?? 0) + value;
  }
}
