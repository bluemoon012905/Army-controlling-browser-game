import { createStateMachine } from "../core/createStateMachine.js";
import { createFixedStepLoop } from "../core/createFixedStepLoop.js";
import { APP_STATES, APP_TRANSITIONS } from "./appStates.js";
import {
  advanceCampaign,
  createCampaignState,
  resolveCurrentStop,
  startCampaign,
} from "../gameplay/createCampaignState.js";
import { GAMEPLAY_PHASES } from "../gameplay/gameplayPhases.js";
import { renderApp } from "../../ui/renderApp.js";

export function createApp({ mountNode }) {
  const context = {
    mountNode,
    campaignState: createCampaignState(),
    gameplayPhase: GAMEPLAY_PHASES.INPUT,
  };

  const appStateMachine = createStateMachine({
    initialState: APP_STATES.BOOT,
    transitions: APP_TRANSITIONS,
    onTransition: () => {
      render();
    },
  });

  const loop = createFixedStepLoop({
    tickMs: 120,
    onTick: () => {
      if (appStateMachine.getState() !== APP_STATES.PLAYING) {
        return;
      }

      runGameplayTick(context);
      evaluateGameOver(appStateMachine, context);
    },
    onRender: () => {
      if (appStateMachine.getState() === APP_STATES.PLAYING) {
        context.gameplayPhase = GAMEPLAY_PHASES.RENDER;
      }

      render();
    },
  });

  function render() {
    renderApp({
      mountNode,
      appState: appStateMachine.getState(),
      context,
      actions: {
        startGame() {
          context.campaignState = createCampaignState();
          startCampaign(context.campaignState);
          appStateMachine.transition(APP_STATES.PLAYING);
          loop.start();
        },
        pauseGame() {
          loop.stop();
          appStateMachine.transition(APP_STATES.PAUSED);
        },
        resumeGame() {
          appStateMachine.transition(APP_STATES.PLAYING);
          loop.start();
        },
        returnToMenu() {
          loop.stop();
          appStateMachine.transition(APP_STATES.MAIN_MENU);
        },
        restartGame() {
          loop.stop();
          context.campaignState = createCampaignState();
          startCampaign(context.campaignState);
          appStateMachine.transition(APP_STATES.PLAYING);
          loop.start();
        },
        resolveStop() {
          resolveCurrentStop(context.campaignState);
          render();
        },
        continueRoute() {
          context.campaignState.status = "battle-resolved";
        },
        spendAtShop() {
          context.campaignState.money = Math.max(
            0,
            context.campaignState.money - 20,
          );
          context.campaignState.log.unshift("Spent 20 money at the shop.");
          context.campaignState.status = "battle-resolved";
          render();
        },
        restArmy() {
          context.campaignState.capturedUnits = Math.max(
            0,
            context.campaignState.capturedUnits - 1,
          );
          context.campaignState.log.unshift("Used a rest stop to regroup.");
          context.campaignState.status = "battle-resolved";
          render();
        },
      },
    });
  }

  return {
    start() {
      appStateMachine.transition(APP_STATES.MAIN_MENU);
      render();
    },
  };
}

function runGameplayTick(context) {
  switch (context.gameplayPhase) {
    case GAMEPLAY_PHASES.INPUT:
      context.gameplayPhase = GAMEPLAY_PHASES.SIMULATE;
      break;
    case GAMEPLAY_PHASES.SIMULATE:
      advanceCampaign(context.campaignState);
      context.gameplayPhase = GAMEPLAY_PHASES.RESOLVE;
      break;
    case GAMEPLAY_PHASES.RESOLVE:
      context.gameplayPhase = GAMEPLAY_PHASES.INPUT;
      break;
    case GAMEPLAY_PHASES.RENDER:
      context.gameplayPhase = GAMEPLAY_PHASES.INPUT;
      break;
    default:
      throw new Error(`Unknown gameplay phase: ${context.gameplayPhase}`);
  }
}

function evaluateGameOver(appStateMachine, context) {
  const totalUnits = context.campaignState.army.reduce(
    (sum, rosterEntry) => sum + rosterEntry.count,
    0,
  );

  if (totalUnits <= 0 && appStateMachine.getState() === APP_STATES.PLAYING) {
    appStateMachine.transition(APP_STATES.GAME_OVER);
  }
}
