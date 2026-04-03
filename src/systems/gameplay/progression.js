const ENEMY_TYPES = ["siege", "field", "defense"];

export function buildEncounterSequence(size = 12) {
  return Array.from({ length: size }, (_, index) => {
    const roll = index % 4;

    if (roll === 0 || roll === 3) {
      const difficulty = 1 + Math.floor(index / 2);
      const enemyType = ENEMY_TYPES[index % ENEMY_TYPES.length];
      return {
        kind: "enemy",
        enemyType,
        difficulty,
        reward: {
          money: 20 + difficulty * 5,
          capturedUnits: 1 + Math.floor(difficulty / 3),
        },
      };
    }

    if (roll === 1) {
      return {
        kind: "shop",
      };
    }

    return {
      kind: "rest",
    };
  });
}

export function drawNextStop(encounterDeck) {
  if (encounterDeck.length === 0) {
    return {
      kind: "enemy",
      enemyType: "field",
      difficulty: 8,
      reward: {
        money: 80,
        capturedUnits: 3,
      },
    };
  }

  return encounterDeck.shift();
}
