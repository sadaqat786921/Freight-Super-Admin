import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Pause, PhoneIncoming, PhoneOutgoing, Play, UserCheck } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, DataTable, DetailShell, Initials, KV, Page, PageHead, Row, Stat, Status, Td, Timeline, TwoLine, useToast } from "@/phase2/ui"
import { calls } from "@/phase2/data"

export default function Calls() {
  const go = useNavigate()
  return (
    <Page>
      <PageHead title="Calls" sub="Every phone call made or answered by the AI — recorded, written down and summarised. Unclear calls go to a person." />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Calls today" value="38" sub="31 answered by the AI" subColor="var(--color-success)" />
        <Stat label="Sent to a person" value="5" sub="Address or price changes" subColor="var(--color-shade-d97706)" />
        <Stat label="No answer" value="2" sub="Sent to dispatch" subColor="var(--color-danger)" />
        <Stat label="Average length" value="1:36" sub="minutes" />
      </div>
      <DataTable head={["Who", "Direction", "Topic", "Delivery", "Language", "Length", "Outcome", "Time"]}>
        {calls.map((c) => (
          <Row key={c.id} onClick={() => go(`/calls/${c.id}`)}>
            <Td><div className="flex items-center gap-3"><Initials name={c.who} square={false} size={32} /><TwoLine top={c.who} bottom={c.org} /></div></Td>
            <Td><span className="inline-flex items-center gap-1.5">{c.dir === "Incoming" ? <PhoneIncoming size={14} className="text-success" /> : <PhoneOutgoing size={14} className="text-brand" />}{c.dir}</span></Td>
            <Td className="font-semibold text-heading">{c.topic}</Td>
            <Td>{c.delivery}</Td>
            <Td>{c.lang}</Td>
            <Td>{c.length}</Td>
            <Td><Status value={c.outcome === "Answered by AI" ? "Resolved" : c.outcome === "No answer" ? "Failed" : "Sent to a Person"} dot={false} /> <span className="ml-1 text-xs text-muted">{c.outcome}</span></Td>
            <Td>{c.time}</Td>
          </Row>
        ))}
      </DataTable>
    </Page>
  )
}

const refToId: Record<string, string> = { "EX-24081": "d1", "EX-24082": "d2", "EX-24083": "d3", "EX-24084": "d4", "EX-24078": "d5", "EX-24085": "d6", "EX-24086": "d7" }

export function CallDetail() {
  const { id } = useParams()
  const go = useNavigate()
  const c = calls.find((x) => x.id === id) || calls[0]
  const [tab, setTab] = useState("summary")
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(0)
  const [outcome, setOutcome] = useState(c.outcome)
  const [toast, show] = useToast()
  const total = c.length.split(":").reduce((m, x) => m * 60 + Number(x), 0) || 1
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setPos((p) => (p + 1 >= total ? (setPlaying(false), total) : p + 1)), 1000)
    return () => window.clearInterval(t)
  }, [playing, total])
  const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`
  return (
    <DetailShell
      backLabel="Calls"
      onBack={() => go("/calls")}
      crumb={c.topic}
      status={<Status value={outcome === "Answered by AI" || outcome === "Handled by a person" ? "Resolved" : outcome === "No answer" ? "Failed" : "Sent to a Person"} />}
      tabs={[["summary", "Summary"], ["transcript", "Transcript"], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          {refToId[c.delivery] && <Btn kind="outline" onClick={() => go(`/deliveries/${refToId[c.delivery]}`)}>Open {c.delivery}</Btn>}
          {outcome !== "Answered by AI" && outcome !== "Handled by a person" && (
            <Btn icon={<UserCheck size={14} />} onClick={() => { setOutcome("Handled by a person"); show("Marked as handled. Saved in History.") }}>I Handled It</Btn>
          )}
        </>
      }
      header={
        <div className="flex items-center gap-4">
          <Initials name={c.who} square={false} size={52} />
          <div className="flex-1"><TwoLine top={<span className="text-lg">{c.who}</span>} bottom={`${c.org} · ${c.dir} call · ${c.time} · ${c.lang}`} /></div>
          <div className="flex w-[360px] items-center gap-3 rounded-xl bg-surface p-3">
            <Btn kind="soft" icon={playing ? <Pause size={14} /> : <Play size={14} />} onClick={() => { if (pos >= total) setPos(0); setPlaying(!playing) }}>{playing ? "Pause" : "Play"}</Btn>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-shade-c7d7fd"><div className="h-full bg-brand transition-all" style={{ width: `${(pos / total) * 100}%` }} /></div>
            <Text className="w-16 text-right text-xs text-muted">{mmss(pos)} / {c.length}</Text>
          </div>
        </div>
      }
    >
      {tab === "summary" && (
        <div className="flex flex-col gap-4">
          <AIBox title="Call summary">{c.summary}</AIBox>
          <KV items={[["Direction", c.dir], ["Language", c.lang], ["Outcome", outcome], ["Delivery", c.delivery], ["Length", c.length], ["Time", c.time]]} />
        </div>
      )}
      {tab === "transcript" && (
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-body">
          {[["AI", "Hello, this is EXTRIA. How can I help?"], [c.who.split(" ")[0], `${c.topic}.`], ["AI", c.summary]].map(([w, t], i) => (
            <div key={i} className={w === "AI" ? "max-w-[75%] rounded-2xl border border-shade-c7d7fd bg-shade-f0f4ff px-4 py-2.5" : "ml-auto max-w-[75%] rounded-2xl bg-neutral-bg px-4 py-2.5"}>
              <b>{w}:</b> {t}
            </div>
          ))}
        </div>
      )}
      {tab === "history" && (
        <Timeline items={[
          ...(outcome === "Handled by a person" ? [{ when: "Just now", who: "Albert Flores", text: "Marked the call as handled", color: "var(--color-purple)" }] : []),
          { when: c.time, who: "AI Helper", text: `Call ${c.dir.toLowerCase()} · ${c.outcome}`, color: "var(--color-brand)" },
        ]} />
      )}
      {toast}
    </DetailShell>
  )
}
