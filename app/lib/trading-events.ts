// SPDX-License-Identifier: AGPL-3.0-only

/** Window event dispatched after a successful trading mutation in this tab. */
export const TRADING_CHANGED_EVENT = "nexora:trading-changed";
/** Cross-tab channel so list pages in other tabs/windows also refresh. */
const TRADING_CHANNEL = "nexora-trading";

/** Notify open trading list pages (same tab and other tabs) that a state changed. */
export function emitTradingChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(TRADING_CHANGED_EVENT));
  if (typeof BroadcastChannel === "undefined") return;
  const channel = new BroadcastChannel(TRADING_CHANNEL);
  channel.postMessage("changed");
  channel.close();
}

export { TRADING_CHANNEL };
