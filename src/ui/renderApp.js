import { APP_STATES } from "../systems/app/appStates.js";

export function renderApp({ mountNode, appState, context, actions }) {
  switch (appState) {
    case APP_STATES.MAIN_MENU:
      mountNode.innerHTML = renderMainMenu();
      bind(mountNode, '[data-action="start"]', actions.startGame);
      return;
    case APP_STATES.PLAYING:
      mountNode.innerHTML = renderPlaying(context);
      bind(mountNode, '[data-action="pause"]', actions.pauseGame);
      bind(mountNode, '[data-action="resolve-stop"]', actions.resolveStop);
      bind(mountNode, '[data-action="continue-route"]', actions.continueRoute);
      bind(mountNode, '[data-action="shop"]', actions.spendAtShop);
      bind(mountNode, '[data-action="rest"]', actions.restArmy);
      return;
    case APP_STATES.PAUSED:
      mountNode.innerHTML = renderPaused(context);
      bind(mountNode, '[data-action="resume"]', actions.resumeGame);
      bind(mountNode, '[data-action="menu"]', actions.returnToMenu);
      return;
    case APP_STATES.GAME_OVER:
      mountNode.innerHTML = renderGameOver(context);
      bind(mountNode, '[data-action="restart"]', actions.restartGame);
      bind(mountNode, '[data-action="menu"]', actions.returnToMenu);
      return;
    default:
      mountNode.innerHTML = "<p>Booting...</p>";
  }
}

function renderMainMenu() {
  return `
    <section class="screen">
      <div class="screen-header">
        <div>
          <p class="screen-subtitle">Top-level App State: main_menu</p>
          <h2>Start a campaign</h2>
        </div>
        <span class="status-line">Ready</span>
      </div>
      <p>
        The scaffold is wired for a campaign route of enemy, shop, and rest stops,
        plus soldier templates built from items and abilities.
      </p>
      <div class="button-row">
        <button class="button button-primary" data-action="start">Start Game</button>
      </div>
    </section>
  `;
}

function renderPlaying(context) {
  const { campaignState, gameplayPhase } = context;
  const currentStop = campaignState.currentStop;
  const totalUnits = campaignState.army.reduce(
    (sum, rosterEntry) => sum + rosterEntry.count,
    0,
  );

  return `
    <section class="screen">
      <div class="screen-header">
        <div>
          <p class="screen-subtitle">App: playing | Loop Phase: ${gameplayPhase}</p>
          <h2>Campaign route ${campaignState.routeStep + 1}</h2>
        </div>
        <button class="button" data-action="pause">Pause</button>
      </div>

      <div class="summary-grid">
        <article class="card">
          <span class="card-label">Money</span>
          <p class="card-value">${campaignState.money}</p>
        </article>
        <article class="card">
          <span class="card-label">Army Size</span>
          <p class="card-value">${totalUnits}</p>
        </article>
        <article class="card">
          <span class="card-label">Captured Units</span>
          <p class="card-value">${campaignState.capturedUnits}</p>
        </article>
        <article class="card">
          <span class="card-label">Score</span>
          <p class="card-value">${campaignState.score}</p>
        </article>
      </div>

      ${renderCurrentStop(currentStop, campaignState.status)}

      <section>
        <h3>Recent Log</h3>
        <ul class="encounter-list">
          ${campaignState.log
            .slice(0, 5)
            .map((entry) => `<li>${entry}</li>`)
            .join("")}
        </ul>
      </section>
    </section>
  `;
}

function renderCurrentStop(currentStop, status) {
  if (!currentStop) {
    return `<p class="empty-note">No encounter selected.</p>`;
  }

  if (status === "awaiting-player" || status === "travelling") {
    if (currentStop.kind === "enemy") {
      return `
        <section>
          <h3>Enemy encounter</h3>
          <p class="encounter-copy">
            ${currentStop.enemyType} battle, difficulty ${currentStop.difficulty}.
          </p>
          <div class="button-row">
            <button class="button button-primary" data-action="resolve-stop">Resolve Battle</button>
          </div>
        </section>
      `;
    }

    if (currentStop.kind === "shop") {
      return `
        <section>
          <h3>Shop stop</h3>
          <p class="encounter-copy">Prototype action: spend 20 money and move on.</p>
          <div class="button-row">
            <button class="button button-primary" data-action="shop">Spend And Continue</button>
          </div>
        </section>
      `;
    }

    return `
      <section>
        <h3>Rest stop</h3>
        <p class="encounter-copy">Prototype action: regroup and convert one captured unit.</p>
        <div class="button-row">
          <button class="button button-primary" data-action="rest">Rest And Continue</button>
        </div>
      </section>
    `;
  }

  if (status === "battle-resolved" || status === "shop" || status === "rest") {
    return `
      <section>
        <h3>Stop resolved</h3>
        <div class="button-row">
          <button class="button button-primary" data-action="continue-route">Travel To Next Stop</button>
        </div>
      </section>
    `;
  }

  return `<p class="empty-note">Current stop: ${currentStop.kind}</p>`;
}

function renderPaused(context) {
  return `
    <section class="screen">
      <p class="screen-subtitle">Top-level App State: paused</p>
      <h2>Campaign paused</h2>
      <p>Route ${context.campaignState.routeStep + 1} is suspended.</p>
      <div class="button-row">
        <button class="button button-primary" data-action="resume">Resume</button>
        <button class="button" data-action="menu">Return To Menu</button>
      </div>
    </section>
  `;
}

function renderGameOver(context) {
  return `
    <section class="screen">
      <p class="screen-subtitle">Top-level App State: game_over</p>
      <h2>Army defeated</h2>
      <p>Final score: ${context.campaignState.score}</p>
      <div class="button-row">
        <button class="button button-primary" data-action="restart">Restart</button>
        <button class="button" data-action="menu">Return To Menu</button>
      </div>
    </section>
  `;
}

function bind(root, selector, handler) {
  const node = root.querySelector(selector);
  if (node) {
    node.addEventListener("click", handler);
  }
}
