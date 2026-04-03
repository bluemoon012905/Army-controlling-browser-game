import { createInitialRoster } from "../units/unitFactory.js";
import { buildEncounterSequence, drawNextStop } from "./progression.js";

export function createCampaignState() {
  return {
    worldTick: 0,
    score: 0,
    routeStep: 0,
    money: 125,
    capturedUnits: 0,
    army: createInitialRoster(),
    encounterDeck: buildEncounterSequence(),
    currentStop: null,
    status: "idle",
    log: ["Campaign created."],
  };
}

export function advanceCampaign(campaignState) {
  campaignState.worldTick += 1;

  if (campaignState.status === "battle-resolved") {
    campaignState.routeStep += 1;
    campaignState.currentStop = drawNextStop(campaignState.encounterDeck);
    campaignState.status = "travelling";
    campaignState.log.unshift(
      `Route ${campaignState.routeStep}: ${campaignState.currentStop.kind}`,
    );
    return;
  }

  if (campaignState.status === "travelling" || campaignState.status === "idle") {
    campaignState.status = "awaiting-player";
  }
}

export function startCampaign(campaignState) {
  campaignState.currentStop = drawNextStop(campaignState.encounterDeck);
  campaignState.status = "travelling";
  campaignState.log.unshift(`Starting route: ${campaignState.currentStop.kind}`);
}

export function resolveCurrentStop(campaignState) {
  const stop = campaignState.currentStop;

  if (!stop) {
    return;
  }

  switch (stop.kind) {
    case "enemy":
      campaignState.money += stop.reward.money;
      campaignState.capturedUnits += stop.reward.capturedUnits;
      campaignState.score += stop.difficulty * 10;
      campaignState.status = "battle-resolved";
      campaignState.log.unshift(
        `Won ${stop.enemyType} fight. +${stop.reward.money} money, +${stop.reward.capturedUnits} captured.`,
      );
      break;
    case "shop":
      campaignState.status = "shop";
      campaignState.log.unshift("Reached a shop.");
      break;
    case "rest":
      campaignState.status = "rest";
      campaignState.log.unshift("Reached a rest stop.");
      break;
    default:
      throw new Error(`Unknown stop kind: ${stop.kind}`);
  }
}
