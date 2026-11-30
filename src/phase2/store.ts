import { useSyncExternalStore } from "react"
import { invoices as invoiceSeed, payouts as payoutSeed } from "@/phase2/data"

/**
 * Tiny shared store so a change on one screen shows on every other screen
 * (for example, approving a payout on its page updates the Payments list).
 * Replace with API calls + RTK Query cache when the backend is connected.
 */
function createStore<T>(initial: T) {
  let value = initial
  const subs = new Set<() => void>()
  return {
    get: () => value,
    set: (next: T | ((v: T) => T)) => {
      value = typeof next === "function" ? (next as (v: T) => T)(value) : next
      subs.forEach((f) => f())
    },
    use: () =>
      useSyncExternalStore(
        (f) => {
          subs.add(f)
          return () => subs.delete(f)
        },
        () => value,
      ),
  }
}

export type Payout = (typeof payoutSeed)[number] & { reason?: string; approvals?: string[]; history?: { when: string; who: string; text: string }[] }
export const payoutStore = createStore<Payout[]>(payoutSeed as Payout[])
export const invoiceStore = createStore(invoiceSeed.map((i) => ({ ...i, reminders: 0 })))

export const now = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
