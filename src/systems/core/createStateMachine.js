export function createStateMachine(config) {
  let currentState = config.initialState;

  function canTransition(nextState) {
    const allowed = config.transitions[currentState] ?? [];
    return allowed.includes(nextState);
  }

  return {
    getState() {
      return currentState;
    },
    transition(nextState, payload) {
      if (!canTransition(nextState)) {
        throw new Error(
          `Invalid transition from "${currentState}" to "${nextState}".`,
        );
      }

      const previousState = currentState;
      currentState = nextState;
      config.onTransition?.({
        previousState,
        currentState,
        payload,
      });
    },
  };
}
