import { fetchGuildDetails } from "@/lib/discord"
import { getOverview } from "@/lib/bot-data"
import { formatNumber } from "@/lib/utils"
import { StatCard } from "@/components/stat-card"
import { ActivityChart } from "@/components/activity-chart"
import { Users, Activity, MessageSquare, TerminalSquare, Clock } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function OverviewPage({
  params,
}: {
  params: Promise<{ guildId: string }>
}) {
  const { guildId } = await params
  const details = await fetchGuildDetails(guildId)
  const overview = await getOverview(
    guildId,
    details?.approximate_member_count,
    details?.approximate_presence_count,
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Visão geral</h1>
        <p className="text-sm text-muted-foreground">Estatísticas do servidor e do bot.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Users} label="Membros" value={formatNumber(overview.memberCount)} />
        <StatCard
          icon={Activity}
          label="Online agora"
          value={formatNumber(overview.onlineCount)}
        />
        <StatCard
          icon={MessageSquare}
          label="Mensagens hoje"
          value={formatNumber(overview.messagesToday)}
        />
        <StatCard
          icon={TerminalSquare}
          label="Comandos hoje"
          value={formatNumber(overview.commandsToday)}
        />
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Atividade da semana</h2>
            <p className="text-sm text-muted-foreground">Mensagens enviadas por dia</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">
            <Clock className="h-3.5 w-3.5" />
            Uptime {overview.uptime}
          </span>
        </div>
        <ActivityChart data={overview.chart} />
      </div>
    </div>
  )
}
