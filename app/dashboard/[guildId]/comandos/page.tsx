import { getCommands } from "@/lib/bot-data"
import { CommandsList } from "@/components/commands-list"

export const dynamic = "force-dynamic"

export default async function CommandsPage({
  params,
}: {
  params: Promise<{ guildId: string }>
}) {
  const { guildId } = await params
  const commands = await getCommands(guildId)
  const enabledCount = commands.filter((c) => c.enabled).length

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Comandos</h1>
        <p className="text-sm text-muted-foreground">
          {enabledCount} de {commands.length} comandos ativos.
        </p>
      </div>
      <CommandsList guildId={guildId} commands={commands} />
    </div>
  )
}
