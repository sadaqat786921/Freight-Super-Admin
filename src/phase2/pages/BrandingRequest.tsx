import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { AlertTriangle, BadgeCheck, Camera, CheckCircle2, Clock, Truck } from "lucide-react"
import Text from "@/components/ui/Text"
import { Btn, DetailShell, Field, KV, Modal, Page, Panel, Status, Timeline, inputCls, useToast } from "@/phase2/ui"
import { carriers } from "@/phase2/data"
import { BRAND_RATE, eur2, updateReq, useBrandReqs } from "@/phase2/branding"
import { CallButton } from "@/phase2/CallBar"
import cn from "@/utils/cn"

const STEPS = ["Applied", "Approved", "Wrap booked", "Photos sent", "Branded"]

/** One Branding Partner request: check, approve with a wrap appointment, check the photos, confirm. */
export default function BrandingRequest() {
  const { id } = useParams()
  const go = useNavigate()
  const reqs = useBrandReqs()
  const r = reqs.find((x) => x.id === id)
  const [tab, setTab] = useState("overview")
  const [modal, setModal] = useState<"" | "approve" | "decline" | "redo">("")
  const [date, setDate] = useState("Mon 22 Dec, 09:00")
  const [place, setPlace] = useState("WrapLab, Carrer de Pere IV 120, Barcelona")
  const [why, setWhy] = useState("")
  const [toast, show] = useToast()
  if (!r) return <Page><Text className="text-muted">Request not found.</Text><Btn className="w-fit" onClick={() => go("/carriers")}>Back to Carriers</Btn></Page>
  const c = carriers.find((k) => k.id === r.carrierId)
  const van = c?.vans.find((v) => v.plate === r.plate)
  const at = r.status === "Declined" ? 1 : STEPS.indexOf(r.status)
  const checks: [string, boolean, string][] = [
    ["Carrier is verified (KYB and KYC)", c?.kyb === "Passed" && c?.kyc === "Passed", c ? `${c.kyb} · ${c.kyc}` : "—"],
    ["Van papers are valid", van?.papers === "Valid", van?.papers || "—"],
    ["Report card is 80 or more", (c?.score || 0) >= 80, `${c?.score || 0} / 100`],
    ["Carrier is active", c?.status === "Active", c?.status || "—"],
  ]
  const allOk = checks.every(([, ok]) => ok)
  const close = () => { setModal(""); setWhy("") }
  return (
    <DetailShell backLabel="Carriers" onBack={() => go("/carriers?view=requests")} crumb={`Branding · ${r.plate}`} status={<Status value={r.status} />}
      tabs={[["overview", "Overview"], ["history", `History (${r.history.length})`]]} tab={tab} setTab={setTab}
      actions={<>
        {c && <Btn kind="outline" onClick={() => go(`/carriers/${c.id}`)}>Open Carrier</Btn>}
        {c && <CallButton label={`Call ${c.owner.split(" ")[0]}`} who={c.owner} org={c.company} role="Carrier" phone="+34 9•• ••• 210" delivery="—" />}
        {r.status === "Applied" && <><Btn kind="danger" onClick={() => setModal("decline")}>Decline</Btn><Btn onClick={() => setModal("approve")}>Approve & Book Wrap</Btn></>}
        {r.status === "Photos sent" && <><Btn kind="outline" onClick={() => setModal("redo")}>Ask for New Photos</Btn><Btn kind="success" onClick={() => { updateReq(r.id, { status: "Branded" }, "Branding confirmed. GPS kilometres count from today."); show(`${r.plate} is now an EXTRIA branded van`) }}>Confirm Branding</Btn></>}
      </>}
      header={
        <div className="flex items-center gap-5">
          <div className="grid size-16 place-items-center rounded-2xl bg-purple-bg text-purple"><Truck size={28} /></div>
          <div className="flex-1"><Text as="h2" className="text-xl font-bold text-heading">{r.carrier} · {r.plate}</Text><Text className="mt-1 text-sm text-muted">{r.vanType} · applied {r.applied}</Text></div>
          {[[`${r.kmMonth.toLocaleString()} km`, "Per month (carrier’s estimate)"], [eur2(r.kmMonth * BRAND_RATE), "Estimated bonus per month"], [r.wrap?.date || "—", "Wrap appointment"]].map(([v, k]) => (
            <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center"><Text className="text-lg font-extrabold text-brand">{v}</Text><Text className="text-xs font-semibold text-muted">{k}</Text></div>
          ))}
        </div>
      }>
      {tab === "overview" && (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-5 gap-2">
            {STEPS.map((st, i) => (
              <div key={st}>
                <div className={cn("h-1.5 rounded-full", r.status === "Declined" && i === 1 ? "bg-danger" : i < at || r.status === "Branded" ? "bg-success" : i === at ? "bg-brand" : "bg-neutral-bg")} />
                <Text className={cn("mt-1.5 text-xs font-semibold", i <= at ? "text-heading" : "text-shade-9ca3af")}>{r.status === "Declined" && i === 1 ? "Declined" : st}</Text>
              </div>
            ))}
          </div>
          {r.status === "Declined" && <div className="flex items-start gap-3 rounded-2xl bg-danger-bg p-5 text-sm text-heading"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-danger" /><span><b>Declined.</b> {r.reason}</span></div>}
          {r.status === "Wrap booked" && <div className="flex items-start gap-3 rounded-2xl bg-warning-bg p-5 text-sm text-heading"><Clock size={18} className="mt-0.5 shrink-0 text-shade-d97706" /><span><b>Wrap booked for {r.wrap?.date}</b> at {r.wrap?.place}. Waiting for the carrier to send 4 photos after the wrap.</span></div>}
          {r.status === "Branded" && <div className="flex items-center gap-3 rounded-2xl bg-success-bg p-5 text-sm text-heading"><BadgeCheck size={20} className="text-success" /><span><b>{r.plate} is an EXTRIA branded van.</b> GPS kilometres count towards the monthly bonus.</span></div>}
          <div className="grid grid-cols-3 gap-5">
            <Panel title="Checks" className="col-span-2 border border-border shadow-none!">
              {checks.map(([k, ok, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-neutral-bg py-2.5 text-sm last:border-0">
                  <span className="flex items-center gap-2 text-body">{ok ? <CheckCircle2 size={16} className="text-success" /> : <AlertTriangle size={16} className="text-danger" />}{k}</span>
                  <span className={ok ? "font-semibold text-heading" : "font-semibold text-danger"}>{v}</span>
                </div>
              ))}
              {r.status === "Applied" && <Text className={cn("mt-3 text-xs font-semibold", allOk ? "text-success" : "text-danger")}>{allOk ? "All checks pass. You can approve." : "Not all checks pass. Think about declining with a clear reason."}</Text>}
            </Panel>
            <Panel title="Van" className="border border-border shadow-none!">
              <KV cols={1} items={[["Plate", r.plate], ["Type", r.vanType], ["Capacity", van?.capacity || "—"], ["Now", van?.status || "—"]]} />
            </Panel>
          </div>
          {(r.status === "Photos sent" || r.status === "Branded") && (
            <Panel title="Photos from the carrier" className="border border-border shadow-none!">
              <div className="grid grid-cols-4 gap-3">
                {["Front", "Back", "Left side", "Right side"].map((sd) => (
                  <button key={sd} onClick={() => show(`${sd} photo opened`)} className="flex h-32 flex-col items-center justify-center gap-2 rounded-xl bg-neutral-bg text-sm font-semibold text-muted hover:ring-2 hover:ring-brand"><Camera size={22} />{sd}</button>
                ))}
              </div>
            </Panel>
          )}
        </div>
      )}
      {tab === "history" && <Panel className="border border-border shadow-none!"><Timeline items={[...r.history].reverse()} /></Panel>}
      {modal === "approve" && (
        <Modal title="Approve and book the wrap" sub="The carrier gets the date and place by notification and email." onClose={close}
          footer={<><Btn kind="outline" onClick={close}>Cancel</Btn><Btn disabled={!date.trim() || !place.trim()} onClick={() => {
            updateReq(r.id, { status: "Wrap booked", wrap: { date: date.trim(), place: place.trim() } }, `Approved; wrap booked for ${date.trim()} at ${place.trim()}`)
            close(); show("Approved. The carrier has the wrap appointment.")
          }}>Approve & Book</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="Wrap date and time"><input className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
            <Field label="Wrap workshop"><input className={inputCls} value={place} onChange={(e) => setPlace(e.target.value)} /></Field>
          </div>
        </Modal>
      )}
      {(modal === "decline" || modal === "redo") && (
        <Modal title={modal === "decline" ? "Decline this application" : "Ask for new photos"} sub={modal === "decline" ? "The carrier sees your reason and can apply again later." : "Tell the carrier what to fix in the photos."} onClose={close}
          footer={<><Btn kind="outline" onClick={close}>Cancel</Btn><Btn kind={modal === "decline" ? "danger" : "primary"} disabled={!why.trim()} onClick={() => {
            if (modal === "decline") updateReq(r.id, { status: "Declined", reason: why.trim() }, `Declined: ${why.trim()}`)
            else updateReq(r.id, { status: "Wrap booked", photos: 0 }, `Asked for new photos: ${why.trim()}`)
            close(); show(modal === "decline" ? "Declined. The carrier has your reason." : "Sent to the carrier.")
          }}>{modal === "decline" ? "Decline" : "Send"}</Btn></>}>
          <textarea value={why} onChange={(e) => setWhy(e.target.value)} placeholder={modal === "decline" ? "For example: the report card is below 80." : "For example: the left side photo is blurry."} className="h-28 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
