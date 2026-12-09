"use client";

import { useEffect, useRef } from "react";

// Calls a function again and again while a flag is true, once every interval. The examples of
// the Progress page use it to pass the time of an upload. The function it calls is always the
// latest one, so it reads the state of the render it belongs to.
export const useTick = function useTick(
  isRunning: boolean,
  interval: number,
  onTick: () => void,
) {
  const latest = useRef(onTick);
  useEffect(() => {
    latest.current = onTick;
  });
  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      latest.current();
    }, interval);
    return () => {
      window.clearInterval(timer);
    };
  }, [isRunning, interval]);
};
