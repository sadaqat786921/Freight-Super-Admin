import { useSyncExternalStore } from "react"

/* Branding Partner requests and statement disputes (sample data, same story as the Carrier Portal). */
export type BrandReqStatus = "Applied" | "Approved" | "Wrap booked" | "Photos sent" | "Branded" | "Declined"
export type BrandReq = {
  id: string; carrierId: string; carrier: string; plate: string; vanType: string; kmMonth: number; applied: string
  status: BrandReqStatus; wrap?: { date: string; place: string }; reason?: string; photos: number; history: { when: string; text: string; who?: string }[]
}
export type BrandDispute = {
  id: string; carrierId: string; carrier: string; month: string; van: string; text: string; status: "Open" | "Adjusted" | "Not changed"
  addKm?: number; answer?: string; history: { when: string; text: string; who?: string }[]
}

let reqs: BrandReq[] = [
  { id: "br1", carrierId: "k2", carrier: "TransEuropa Logistics", plate: "5590 MZX", vanType: "Light Commercial", kmMonth: 9200, applied: "Today 09:12", status: "Applied", photos: 0,
    history: [{ when: "Today 09:12", text: "Carrier applied for EXTRIA branding", who: "Marc Vidal" }] },
  { id: "br2", carrierId: "k2", carrier: "TransEuropa Logistics", plate: "8844 LKD", vanType: "Box truck", kmMonth: 7000, applied: "8 Dec 2026", status: "Photos sent", photos: 4,
    wrap: { date: "Mon 15 Dec, 10:00", place: "WrapLab, Carrer de Pere IV 120, Barcelona" },
    history: [{ when: "8 Dec", text: "Carrier applied", who: "Marc Vidal" }, { when: "9 Dec", text: "Approved; wrap booked for Mon 15 Dec at WrapLab, Barcelona", who: "Elena Ruiz" }, { when: "Yesterday 17:40", text: "Carrier sent 4 photos of the branded van", who: "Marc Vidal" }] },
  { id: "br3", carrierId: "k1", carrier: "Iberia Express Cargo", plate: "1209 GTR", vanType: "Van", kmMonth: 6500, applied: "2 Dec 2026", status: "Wrap booked", photos: 0,
    wrap: { date: "Fri 19 Dec, 09:00", place: "SignFleet Wraps, Calle de Alcalá 410, Madrid" },
    history: [{ when: "2 Dec", text: "Carrier applied", who: "Lucía Navarro" }, { when: "3 Dec", text: "Approved", who: "Elena Ruiz" }, { when: "3 Dec", text: "Wrap booked: Fri 19 Dec, 09:00 at SignFleet Wraps, Madrid", who: "Elena Ruiz" }] },
  { id: "br4", carrierId: "k5", carrier: "Pyrenees Freight", plate: "3321 BCX", vanType: "Van", kmMonth: 5000, applied: "28 Nov 2026", status: "Declined", photos: 0,
    reason: "The van’s papers have expired and the report card is below 80. Please renew the papers and apply again once the score is 80 or more.",
    history: [{ when: "28 Nov", text: "Carrier applied", who: "Elena Sanz" }, { when: "29 Nov", text: "Declined: papers expired, report card below 80", who: "Elena Ruiz" }] },
]
let disputes: BrandDispute[] = [
  { id: "bd1", carrierId: "k6", carrier: "Lyon Rapide Transport", month: "November 2026", van: "GH-412-PL", text: "The driver app was offline on 20 Nov. We drove Lyon → Marseille and back, about 620 km, that is missing.", status: "Open",
    history: [{ when: "2 Dec 11:05", text: "Carrier disputed the November statement", who: "Camille Martin" }] },
]
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
const stamp = () => `Today ${new Date().toTimeString().slice(0, 5)}`

export const useBrandReqs = () => useSyncExternalStore(subscribe, () => reqs)
export const useBrandDisputes = () => useSyncExternalStore(subscribe, () => disputes)
export const updateReq = (id: string, patch: Partial<BrandReq>, text: string, who = "Albert Flores") => {
  reqs = reqs.map((r) => (r.id === id ? { ...r, ...patch, history: [...r.history, { when: stamp(), text, who }] } : r)); emit()
}
export const updateDispute = (id: string, patch: Partial<BrandDispute>, text: string, who = "Albert Flores") => {
  disputes = disputes.map((d) => (d.id === id ? { ...d, ...patch, history: [...d.history, { when: stamp(), text, who }] } : d)); emit()
}
export const BRAND_RATE = 0.04
export const eur2 = (n: number) => "€" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
