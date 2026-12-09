// SPDX-License-Identifier: AGPL-3.0-only
"use client";

import { useEffect, useRef } from "react";
import { TRADING_CHANGED_EVENT, TRADING_CHANNEL } from "@/app/lib/trading-events";

/** Keep a trading list fresh: after any trading change, on focus, and on a slow poll while visible. */
export function useTradingSync(
  refresh: () => void | Promise<void>,
  { enabled = true, pollMs = 15_000 }: { enabled?: boolean; pollMs?: number } = {},
) {
  const refreshRef = useRef(refresh);

  useEffect(() => {
    refreshRef.current = refresh;
  }, [refresh]);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const run = () => {
      void refreshRef.current();
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") run();
    };
    const onPoll = () => {
      if (document.visibilityState === "visible") run();
    };

    window.addEventListener(TRADING_CHANGED_EVENT, run);
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);

    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(TRADING_CHANNEL);
    if (channel) channel.onmessage = run;

    const timer = window.setInterval(onPoll, pollMs);

    return () => {
      window.removeEventListener(TRADING_CHANGED_EVENT, run);
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
      channel?.close();
      window.clearInterval(timer);
    };
  }, [enabled, pollMs]);
}
