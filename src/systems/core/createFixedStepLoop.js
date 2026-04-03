export function createFixedStepLoop({
  tickMs = 100,
  maxFrameMs = 250,
  onTick,
  onRender,
}) {
  let frameHandle = null;
  let previousTime = 0;
  let accumulatorMs = 0;

  function frame(now) {
    if (previousTime === 0) {
      previousTime = now;
    }

    const elapsedMs = Math.min(now - previousTime, maxFrameMs);
    previousTime = now;
    accumulatorMs += elapsedMs;

    while (accumulatorMs >= tickMs) {
      onTick({
        tickMs,
        now,
      });
      accumulatorMs -= tickMs;
    }

    onRender({
      alpha: accumulatorMs / tickMs,
      now,
    });

    frameHandle = window.requestAnimationFrame(frame);
  }

  return {
    start() {
      if (frameHandle !== null) {
        return;
      }

      previousTime = 0;
      accumulatorMs = 0;
      frameHandle = window.requestAnimationFrame(frame);
    },
    stop() {
      if (frameHandle === null) {
        return;
      }

      window.cancelAnimationFrame(frameHandle);
      frameHandle = null;
      previousTime = 0;
      accumulatorMs = 0;
    },
  };
}
