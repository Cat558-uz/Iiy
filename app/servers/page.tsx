import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"
import { fetchUserGuilds, fetchBotGuildIds, canManageGuild, guildIconUrl } from "@/lib/discord"
import Link from "next/link"
import Image from "next/image"
import { Plus, ArrowRight } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"

export const dynamic = "force-dynamic"

export default async function ServersPage() {
  const session = await getSession()
  if (!session) redirect("/")

  const [guilds, botGuildIds] = await Promise.all([
    fetchUserGuilds(session.accessToken),
    fetchBotGuildIds(),
  ])

  const managed = guilds.filter((g) => g.owner || canManageGuild(g.permissions))
  const withBot = managed.filter((g) => botGuildIds.has(g.id))
  const withoutBot = managed.filter((g) => !botGuildIds.has(g.id))
  const inviteUrl = `https://discord.com/oauth2/authorize?client_id=${process.env.DISCORD_CLIENT_ID}&permissions=8&scope=bot%20applications.commands`

  return (
    <main className="min-h-screen">
      <header className="flex items-center justify-between border-b border-border px-5 py-4 md:px-8">
        <div className="flex items-center gap-2.5">
          <Image src="/bot-logo.png" alt="Logo do Iiy" width={32} height={32} className="rounded-lg" />
          <span className="font-semibold tracking-tight">Iiy</span>
        </div>
        <LogoutButton />
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <h1 className="text-2xl font-bold tracking-tight">Selecione um servidor</h1>
        <p className="mt-1 text-muted-foreground">Escolha um servidor para gerenciar o bot.</p>

        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Servidores com o bot
          </h2>
          {withBot.length === 0 ? (
            <p className="mt-4 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
              O bot ainda não está em nenhum servidor que você administra. Adicione-o em um servidor abaixo.
            </p>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {withBot.map((g) => (
                <li key={g.id}>
                  <Link
                    href={`/dashboard/${g.id}`}
                    className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-accent"
                  >
                    <GuildIcon id={g.id} icon={g.icon} name={g.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{g.name}</p>
                      <p className="text-xs text-muted-foreground">{g.owner ? "Proprietário" : "Administrador"}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {withoutBot.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Adicionar o bot
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {withoutBot.map((g) => (
                <li key={g.id}>
                  <a
                    href={`${inviteUrl}&guild_id=${g.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-dashed border-border bg-card/50 p-4 transition-colors hover:border-primary/50 hover:bg-accent"
                  >
                    <GuildIcon id={g.id} icon={g.icon} name={g.name} muted />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-muted-foreground">{g.name}</p>
                      <p className="text-xs text-muted-foreground">Clique para adicionar</p>
                    </div>
                    <Plus className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  )
}

function GuildIcon({
  id,
  icon,
  name,
  muted,
}: {
  id: string
  icon: string | null
  name: string
  muted?: boolean
}) {
  const url = guildIconUrl(id, icon)
  if (url) {
    return <Image src={url || "/placeholder.svg"} alt={`Ícone de ${name}`} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
  }
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold ${
        muted ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"
      }`}
    >
      {initials}
    </div>
  )
}
