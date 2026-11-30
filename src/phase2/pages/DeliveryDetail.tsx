import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Camera, CheckCircle2, FileText, Languages, MapPin, Mic, Paperclip, Send, Sparkles, UserPlus, XCircle } from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import {
  AIBox, Bar, Btn, DetailShell, Field, Initials, KV, Modal, Panel, Status, SubTitle, Timeline, TwoLine, inputCls, useToast,
} from "@/phase2/ui"
import { carrierSuggestions, carriers, deliveries, docRules, roomMessages } from "@/phase2/data"
import cn from "@/utils/cn"

const roleColor: Record<string, [string, string, string]> = {
  ai: ["#E0E7FF", "#315BEA", "AI Helper"],
  driver: ["#FEF3C7", "#B45309", "Driver"],
  customer: ["#DCFCE7", "#15803D", "Customer"],
  carrier: ["#F3E8FF", "#7C3AED", "Carrier"],
  team: ["#0B1020", "#FFFFFF", "EXTRIA team"],
}

export default function DeliveryDetail() {
  const { id } = useParams()
  return <DeliveryDetailPage key={id} />
}

function DeliveryDetailPage() {
  const { id } = useParams()
  const go = useNavigate()
  const [d, setD] = useState(deliveries.find((x) => x.id === id) || deliveries[0])
  const [tab, setTab] = useState(d.status === "On the Road" || d.status === "Problem" ? "room" : d.status === "Waiting for Carrier" ? "carrier" : "overview")
  const [msgs, setMsgs] = useState(roomMessages)
  const [text, setText] = useState("")
  const [addDriver, setAddDriver] = useState(false)
  const [step, setStep] = useState(1)
  const [toast, show] = useToast()
  const failed = d.docs.filter((x) => x.status === "Failed")
  const needed = docRules[d.category] || d.docs.map((x) => x.name)
  const carrierObj = carriers.find((c) => c.company === d.carrier)

  const tabs: [string, string][] = [
    ["overview", "Overview"],
    ["documents", "Goods & Documents"],
    ["carrier", "Carrier"],
    ["room", "Transport Room"],
    ["proof", "Proof of Delivery"],
    ["history", "History"],
  ]

  const send = () => {
    if (!text.trim()) return
    setMsgs([...msgs, { who: "Albert Flores", role: "team", time: "now", text }])
    setText("")
  }

  return (
    <DetailShell
      backLabel="Deliveries"
      onBack={() => go("/deliveries")}
      crumb={d.ref}
      status={<Status value={d.status} />}
      tabs={tabs}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          {failed.length > 0 && <Btn kind="soft" onClick={() => show("Request sent to the customer in the Transport Room")}>Ask Customer for Document</Btn>}
          {d.status === "Waiting for Carrier" && <Btn onClick={() => setTab("carrier")}>Choose Carrier</Btn>}
          {d.carrier && !d.driver && <Btn icon={<UserPlus size={14} />} onClick={() => { setStep(1); setAddDriver(true) }}>Add Driver</Btn>}
          {(d.status === "On the Road" || d.status === "Problem") && <Btn kind="outline" onClick={() => setTab("room")}>Open Transport Room</Btn>}
        </>
      }
      header={
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-light text-brand"><MapPin size={24} /></div>
            <div className="flex-1">
              <Text as="h2" className="text-xl font-bold">{d.from} → {d.to}</Text>
              <Text className="mt-1 text-sm text-muted">{d.customer} · {d.goods}</Text>
            </div>
            {[["Pickup", d.pickup], ["Arrival", d.eta], ["Price", d.price]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center">
                <Text className="text-base font-extrabold text-brand">{v}</Text>
                <Text className="text-xs font-semibold text-muted">{k}</Text>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {["Requested", "Documents OK", "Carrier assigned", "On the road", "Delivered"].map((s, i) => {
              const reached = [d.progress >= 0, failed.length === 0, !!d.carrier, d.progress > 5, d.progress === 100][i]
              return (
                <div key={s}>
                  <div className={cn("h-1.5 rounded-full", reached ? (d.status === "Problem" && i === 3 ? "bg-danger" : "bg-brand") : "bg-neutral-bg")} />
                  <Text className={cn("mt-1.5 text-xs font-semibold", reached ? "text-heading" : "text-shade-9ca3af")}>{s}</Text>
                </div>
              )
            })}
          </div>
        </div>
      }
    >
      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <Panel title="Delivery details" className="col-span-2 border border-border shadow-none!">
            <KV items={[
              ["Customer", d.customer], ["Pickup", `${d.from} · ${d.pickup}`], ["Drop-off", `${d.to} · ${d.eta}`],
              ["Goods", d.goods], ["Weight", d.weight], ["AI goods category", <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-bold text-brand">{d.category}</span>],
              ["Carrier", d.carrier || "Not assigned"], ["Driver", d.driver || "Not added"], ["Van", d.van || "—"],
            ]} />
          </Panel>
          <div className="flex flex-col gap-5">
            {d.risk && (
              <AIBox title={d.status === "Problem" ? "Problem detected" : "Delay risk"}>
                {d.status === "Problem" ? "The van has not moved for 42 minutes near Narbonne and the driver is not answering. Strawberries are chilled goods — act within 30 minutes." : "Traffic near Perpignan. Arrival may be 25 minutes late. Temperature is fine (4 °C)."}
                <Btn kind="ghost" className="mt-2 px-0" onClick={() => go("/alerts")}>See the alert →</Btn>
              </AIBox>
            )}
            <Panel title="Documents" className="border border-border shadow-none!">
              <Text className="text-3xl font-bold text-heading">{d.docs.length - failed.length}/{needed.length}</Text>
              <Text className="mt-1 text-xs text-muted">{failed.length ? `${failed.length} document needs fixing` : "All required documents accepted by the AI"}</Text>
              <Btn kind="ghost" className="mt-2 px-0" onClick={() => setTab("documents")}>Check documents →</Btn>
            </Panel>
          </div>
        </div>
      )}

      {tab === "documents" && (
        <div className="flex flex-col gap-5">
          <AIBox title="AI goods check">
            The customer described: <i>"{d.goods}"</i>. The AI classed this as <b>{d.category}</b> and asked for {needed.length} documents.
            {failed.length ? " One document did not pass, so this request cannot go to a carrier yet." : " Every document is present, readable and in date."}
          </AIBox>
          <div>
            <SubTitle>Required for {d.category}</SubTitle>
            <div className="flex flex-col gap-2">
              {d.docs.map((x) => (
                <div key={x.name} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
                  {x.status === "Failed" ? <XCircle size={20} className="text-danger" /> : <CheckCircle2 size={20} className="text-success" />}
                  <div className="flex-1"><TwoLine top={x.name} bottom={x.note || "Uploaded by the customer · checked by AI"} /></div>
                  <Btn kind="outline" icon={<FileText size={14} />}>View</Btn>
                  <Status value={x.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "carrier" && (
        d.carrier ? (
          <div className="grid grid-cols-3 gap-5">
            <Panel title="Assigned carrier" className="col-span-2 border border-border shadow-none!">
              <div className="flex items-center gap-4">
                <Initials name={d.carrier} size={48} />
                <div className="flex-1"><TwoLine top={d.carrier} bottom={`Score ${carrierObj?.score} · On-time ${carrierObj?.onTime}% · ★ ${carrierObj?.rating.toFixed(1)}`} /></div>
                <Btn kind="outline" onClick={() => go(`/carriers/${carrierObj?.id}`)}>Open Carrier</Btn>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface p-4"><Text className="text-xs font-bold uppercase text-muted">Van</Text><Text className="mt-1 font-semibold text-heading">{d.van || "Not chosen yet"}</Text></div>
                <div className="rounded-xl bg-surface p-4"><Text className="text-xs font-bold uppercase text-muted">Driver</Text><Text className="mt-1 font-semibold text-heading">{d.driver || "Not added yet"}</Text></div>
              </div>
            </Panel>
            <AIBox title="Why this carrier">Closest free refrigerated van, 96% on-time on Barcelona–Lyon, driver trained for pharma cold chain. Chosen by Albert Flores (AI first choice).</AIBox>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <AIBox title="AI carrier ranking">Ranked by distance to pickup, van type, availability, report card and documents. <b>You make the final choice.</b> If you pick a different carrier, you will be asked for a short reason.</AIBox>
            {carrierSuggestions.map((s, i) => (
              <div key={s.carrier} className={cn("flex items-center gap-5 rounded-2xl border p-5", i === 0 ? "border-brand bg-shade-f8faff" : "border-border bg-white")}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar text-sm font-bold text-white">#{i + 1}</div>
                <Initials name={s.carrier} size={44} />
                <div className="flex-1">
                  <div className="flex items-center gap-2"><Text className="font-bold text-heading">{s.carrier}</Text>{i === 0 && <span className="rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">AI FIRST CHOICE</span>}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">{s.reasons.map((r) => <span key={r} className="rounded-full bg-neutral-bg px-2.5 py-0.5 text-xs text-body">{r}</span>)}</div>
                </div>
                <div className="w-32"><Text className="text-xs text-muted">Confidence</Text><div className="mt-1 flex items-center gap-2"><Bar value={s.confidence} /><b className="text-xs">{s.confidence}%</b></div></div>
                <div className="w-28 text-right"><Text className="font-bold text-heading">{s.price}</Text><Text className="text-xs text-muted">{s.eta}</Text></div>
                <Btn kind={i === 0 ? "primary" : "outline"} onClick={() => { setD({ ...d, carrier: s.carrier, status: "Assigned" }); show(`Job offer sent to ${s.carrier}`) }}>Send Offer</Btn>
              </div>
            ))}
          </div>
        )
      )}

      {tab === "room" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex h-[560px] flex-col overflow-hidden rounded-2xl border border-border">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
              <div>
                <Text className="text-sm font-bold text-heading">Transport Room · {d.ref}</Text>
                <Text className="flex items-center gap-1 text-xs text-muted"><Languages size={12} /> Messages are translated for each person automatically</Text>
              </div>
              {!d.driver && d.carrier && <Btn icon={<UserPlus size={14} />} onClick={() => { setStep(1); setAddDriver(true) }}>Add Driver</Btn>}
            </div>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
              {msgs.map((m, i) => {
                const [bg, fg, label] = roleColor[m.role]
                const mine = m.role === "team"
                return (
                  <div key={i} className={cn("flex gap-3", mine && "flex-row-reverse")}>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold" style={{ background: bg, color: fg }}>
                      {m.role === "ai" ? <Sparkles size={14} /> : m.who.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                    </div>
                    <div className={cn("max-w-[75%]", mine && "text-right")}>
                      <Text className="text-xs text-muted"><b className="text-heading">{m.who}</b> · {label} · {m.time}</Text>
                      <div className={cn("mt-1 inline-block rounded-2xl px-4 py-2.5 text-left text-sm", mine ? "bg-brand text-white" : m.role === "ai" ? "border border-shade-c7d7fd bg-shade-f0f4ff text-body" : "bg-neutral-bg text-body")}>
                        {m.text}
                        {"translated" in m && m.translated && <div className="mt-1.5 border-t border-black/10 pt-1.5 text-xs italic text-muted">Translated: {m.translated as string}</div>}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <Button aria-label="Attach a file" title="Attach a file" onClick={() => setMsgs([...msgs, { who: "Albert Flores", role: "team", time: "now", text: "Attached: delivery-note.pdf" }])} className="rounded-lg p-2 text-muted hover:bg-neutral-bg"><Paperclip size={17} /></Button>
              <Button aria-label="Send a voice message" title="Send a voice message" onClick={() => setMsgs([...msgs, { who: "Albert Flores", role: "team", time: "now", text: "Voice message (0:12) · AI text: Please call the receiver 15 minutes before arrival." }])} className="rounded-lg p-2 text-muted hover:bg-neutral-bg"><Mic size={17} /></Button>
              <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a message to everyone in this delivery..." className="h-10 flex-1 rounded-lg bg-surface px-3 text-sm outline-none" />
              <Btn icon={<Send size={14} />} onClick={send} disabled={!text.trim()}>Send</Btn>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-2xl border border-border">
              <svg viewBox="0 0 300 170" className="block w-full bg-shade-f0f4ff">
                <path d="M30 140 C 90 120, 120 60, 180 70 S 260 40, 275 25" fill="none" stroke="#C7D7FD" strokeWidth="6" strokeLinecap="round" />
                <path d="M30 140 C 90 120, 120 60, 180 70" fill="none" stroke="#315BEA" strokeWidth="6" strokeLinecap="round" />
                <circle cx="30" cy="140" r="7" fill="#0B1020" />
                <circle cx="275" cy="25" r="7" fill="#2E9E5B" />
                <circle cx="180" cy="70" r="10" fill={d.status === "Problem" ? "#D64545" : "#315BEA"} stroke="#fff" strokeWidth="3" />
                <text x="40" y="160" fontSize="10" fill="#374151" fontWeight="600">{d.from}</text>
                <text x="210" y="16" fontSize="10" fill="#374151" fontWeight="600">{d.to}</text>
              </svg>
              <div className="flex items-center justify-between p-4">
                <TwoLine top={d.status === "Problem" ? "Van stopped 42 min" : `Arrives ${d.eta}`} bottom={`Live GPS · ${d.van || "van"} · updated 1 min ago`} />
                <Status value={d.status === "Problem" ? "Problem" : d.risk ? "At Risk" : "On Time"} />
              </div>
            </div>
            <Panel title="In this room" className="border border-border shadow-none!">
              {[
                [d.customer, "Customer", "Laura Méndez"],
                ["EXTRIA team", "Your team", "Albert Flores"],
                [d.carrier || "—", "Carrier", carrierObj?.dispatcher || carrierObj?.owner || "—"],
                [d.driver || "No driver yet", "Driver", d.van || ""],
              ].map(([n, r, s]) => (
                <div key={r} className="flex items-center gap-3 border-b border-neutral-bg py-2.5 last:border-0">
                  <Initials name={n} square={false} size={30} />
                  <div className="flex-1"><TwoLine top={n} bottom={`${r} · ${s}`} /></div>
                  {r === "Driver" && !d.driver && d.carrier && <Btn kind="ghost" onClick={() => { setStep(1); setAddDriver(true) }}>+ Add</Btn>}
                </div>
              ))}
              <div className="flex items-center gap-3 pt-2.5">
                <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-brand-light text-brand"><Sparkles size={14} /></div>
                <TwoLine top="AI Helper" bottom="Posts updates and warnings" />
              </div>
            </Panel>
          </div>
        </div>
      )}

      {tab === "proof" && (
        d.status === "Delivered" ? (
          <div className="grid grid-cols-3 gap-5">
            <div className="flex h-48 items-center justify-center rounded-2xl bg-neutral-bg text-muted"><Camera size={28} /></div>
            <div className="flex h-48 items-center justify-center rounded-2xl border border-border font-[cursive] text-3xl text-heading">J. Puig</div>
            <Panel title="Delivered" className="border border-border shadow-none!">
              <KV cols={1} items={[["Received by", "Jordi Puig"], ["Time", "Fri 14:02"], ["Driver", d.driver || "—"], ["Customer rating for driver", "★★★★★"]]} />
            </Panel>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted">Proof appears here when the driver finishes: photo, signature and the name of the person who received the goods.</div>
        )
      )}

      {tab === "history" && (
        <Timeline items={[
          { when: "12:20", who: "Albert Flores", text: "Approved the AI customer update (new arrival 16:05)", color: "var(--color-purple)" },
          { when: "08:02", who: "Carlos Romero", text: "Started the trip. Live tracking on" },
          { when: "Yesterday 17:40", who: "Iberia Express Cargo", text: "Accepted the job and added driver Carlos Romero" },
          { when: "Yesterday 17:12", who: "Albert Flores", text: "Chose Iberia Express Cargo (AI first choice)", color: "var(--color-purple)" },
          { when: "Yesterday 16:58", who: "AI Helper", text: `Classed goods as ${d.category}. All documents passed`, color: "var(--color-brand)" },
          { when: "Yesterday 16:50", who: "Laura Méndez", text: "Requested the delivery and paid" },
        ]} />
      )}

      {addDriver && (
        <Modal title="Add a driver to this delivery" sub={`${d.ref} · ${d.carrier}`} onClose={() => setAddDriver(false)}
          footer={step === 1
            ? <><Btn kind="outline" onClick={() => setAddDriver(false)}>Cancel</Btn><Btn onClick={() => setStep(2)}>Send Invite</Btn></>
            : <Btn onClick={() => { setAddDriver(false); setD({ ...d, driver: "Miguel Torres" }); show("Driver joined the Transport Room") }}>Done</Btn>}>
          {step === 1 ? (
            <div className="flex flex-col gap-3">
              <Field label="Pick from the carrier's drivers">
                <select className={inputCls}><option>New driver…</option>{carrierObj?.drivers.map((x) => <option key={x.name}>{x.name} · {x.language}</option>)}</select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Full name"><input className={inputCls} defaultValue="Miguel Torres" /></Field>
                <Field label="Mobile number"><input className={inputCls} defaultValue="+34 611 908 221" /></Field>
              </div>
              <Field label="App language"><select className={inputCls}><option>Spanish</option><option>English</option><option>French</option><option>Romanian</option></select></Field>
              <Text className="text-xs text-muted">Your team or the carrier can add the driver. This is saved in the room's history.</Text>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={28} /></div>
              <Text className="font-bold text-heading">Invite sent by SMS</Text>
              <Text className="text-sm text-muted">Miguel opens the link, logs in with a phone code and joins the room. If he hasn't joined 2 hours before pickup, the AI reminds him and then alerts your team.</Text>
            </div>
          )}
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
