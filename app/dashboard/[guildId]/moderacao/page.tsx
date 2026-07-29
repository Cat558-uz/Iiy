import { getModCases, type ModCase } from "@/lib/bot-data"
import { AlertTriangle, VolumeX, LogOut, Ban } from "lucide-react"

export const dynamic = "force-dynamic"

const typeConfig: Record<
  ModCase["type"],
  { label: string; icon: typeof AlertTriangle; className: string }
> = {
  aviso: { label: "Aviso", icon: AlertTriangle, className: "bg-warning/15 text-warning" },
  mute: { label: "Mute", icon: VolumeX, className: "bg-muted text-muted-foreground" },
  kick: { label: "Kick", icon: LogOut, className: "bg-primary/15 text-primary" },
  ban: { label: "Ban", icon: Ban, className: "bg-destructive/15 text-destructive" },
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default async function ModerationPage({
  params,
}: {
  params: Promise<{ guildId: string }>
}) {
  const { guildId } = await params
  const cases = await getModCases(guildId)

  const counts = cases.reduce(
    (acc, c) => {
      acc[c.type] = (acc[c.type] ?? 0) + 1
      return acc
    },
    {} as Record<ModCase["type"], number>,
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Moderação</h1>
        <p className="text-sm text-muted-foreground">Histórico de ações de moderação do bot.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {(Object.keys(typeConfig) as ModCase["type"][]).map((type) => {
          const cfg = typeConfig[type]
          return (
            <div key={type} className="rounded-xl border border-border bg-card p-4">
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${cfg.className}`}>
                <cfg.icon className="h-4 w-4" />
              </span>
              <p className="mt-3 text-xl font-bold">{counts[type] ?? 0}</p>
              <p className="text-xs text-muted-foreground">{cfg.label}s</p>
            </div>
          )
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-3">
          <h2 className="font-semibold">Casos recentes</h2>
        </div>
        <ul className="divide-y divide-border">
          {cases.map((c) => {
            const cfg = typeConfig[c.type]
            return (
              <li key={c.id} className="flex items-start gap-3 px-5 py-4">
                <span className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cfg.className}`}>
                  <cfg.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="font-medium">{c.user}</span>
                    <span className="text-xs text-muted-foreground">por {c.moderator}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{c.reason}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{formatDate(c.date)}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
