import { useNavigate } from "react-router"
import { DashboardData1 } from "@/mock/Dashboard"
import cn from "@/utils/cn"
import { Check as LucideCheck } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import Pill from "@/components/ui/Badge"
import type { DashboardData } from "@/types/DashboardData"
export default function DashboardView({ data }: {} & { data: DashboardData }) {
  const navigate = useNavigate()
  const { metrics, activity, pipeline } = data

  const now = new Date()
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
  const hour = now.getHours()
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"

  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Greeting row */}
      <div className="flex items-start justify-between">
        <div>
          <Text
            as="h2"
            className={cn("text-2xl font-bold", "text-heading!", "preserve-12")}
          >
            {greeting}, Albert 👋
          </Text>
          <Text className={cn("text-sm mt-0.5", "text-muted!")}>
            {dateStr} · Here's what's happening in your pipeline today.
          </Text>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className={cn(
              "rounded-2xl p-5 flex flex-col gap-3",
              "bg-white!",
              "preserve-2",
            )}
          >
            <div className="flex items-center justify-between">
              <Text
                className={cn(
                  "text-sm font-medium",
                  "text-muted!",
                  "preserve-1",
                )}
              >
                {m.label}
              </Text>
              <Pill variant={m.deltaVariant}>{m.delta}</Pill>
            </div>
            <Text
              className={cn(
                "text-4xl font-bold tabular",
                "text-heading!",
                "preserve-14",
              )}
            >
              {m.value}
            </Text>
            <Text
              className={cn("text-xs font-semibold", "preserve-1")}
              style={{ color: m.subColor }}
            >
              {m.sub}
            </Text>
          </div>
        ))}
      </div>

      {/* Two-column row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Recent Activity */}
        <div
          className={cn(
            "col-span-2 rounded-2xl p-5",
            "bg-white!",
            "preserve-2",
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <Text
              as="h3"
              className={cn(
                "font-bold text-base",
                "text-heading!",
                "preserve-1",
              )}
            >
              Recent Activity
            </Text>
            <Button
              onClick={() => navigate("/settings?section=audit")}
              className={cn("text-sm font-semibold", "text-brand!")}
            >
              View all →
            </Button>
          </div>
          <div className="flex flex-col">
            {activity.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-3"
                style={{
                  borderBottom:
                    i < activity.length - 1
                      ? "1px solid var(--color-neutral-bg)"
                      : "none",
                }}
              >
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: a.dot }}
                />
                <div className="flex-1 min-w-0">
                  <Text
                    className={cn(
                      "text-sm font-semibold truncate",
                      "text-heading!",
                      "preserve-1",
                    )}
                  >
                    {a.title}
                  </Text>
                  <Text
                    className={cn("text-xs truncate mt-0.5", "text-muted!")}
                  >
                    {a.company}
                  </Text>
                </div>
                <Text className={cn("text-xs shrink-0", "text-shade-9ca3af!")}>
                  {a.time}
                </Text>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Snapshot */}
        <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-2")}>
          <Text
            as="h3"
            className={cn(
              "font-bold text-base mb-1",
              "text-heading!",
              "preserve-1",
            )}
          >
            Pipeline Snapshot
          </Text>
          <Text className={cn("text-xs mb-4", "text-muted!")}>
            47 total leads in pipeline
          </Text>

          {/* Progress bar */}
          <div
            className={cn(
              "flex rounded-full overflow-hidden mb-5",
              "preserve-15",
            )}
          >
            {pipeline.map((p, i) => (
              <div
                key={i}
                style={{ width: `${p.pct}%`, background: p.color }}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-3">
            {pipeline.map((p, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: p.color }}
                  />
                  <Text className={cn("text-sm", "text-body!", "preserve-1")}>
                    {p.stage}
                  </Text>
                </div>
                <span
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    "bg-neutral-bg!",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {p.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming tasks */}
      <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-2")}>
        <div className="flex items-center justify-between mb-4">
          <Text
            as="h3"
            className={cn("font-bold text-base", "text-heading!", "preserve-1")}
          >
            Today's Tasks
          </Text>
          <Pill variant="brand">5 open</Pill>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {DashboardData1.map((t, i) => (
            <div
              key={i}
              className={cn(
                "flex items-start gap-2.5 p-3 rounded-xl",
                t.done ? "bg-shade-f9fafb!" : "bg-shade-fafbff!",
              )}
              style={{
                border: `1px solid ${
                  t.done
                    ? "var(--color-neutral-bg)"
                    : "var(--color-shade-e8edff)"
                }`,
              }}
            >
              <div
                className={cn(
                  "mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0",
                  t.done ? "bg-success-bg!" : "bg-brand-light!",
                )}
                style={{
                  border: t.done
                    ? "1.5px solid var(--color-success)"
                    : "1.5px solid var(--color-brand)",
                }}
              >
                {t.done && (
                  <LucideCheck
                    width="10"
                    height="10"
                    color="var(--color-success)"
                    strokeWidth={1.7}
                  />
                )}
              </div>
              <Text
                className={cn(
                  "text-sm",
                  t.done ? "text-shade-9ca3af!" : "text-body!",
                  "preserve-1",
                )}
                style={{ textDecoration: t.done ? "line-through" : "none" }}
              >
                {t.label}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
