import { redirect } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { verifyGuildAccess } from "@/lib/guild-access"
import { guildIconUrl } from "@/lib/discord"
import { DashboardNav } from "@/components/dashboard-nav"
import { LogoutButton } from "@/components/logout-button"
import { ChevronLeft } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ guildId: string }>
}) {
  const { guildId } = await params
  const access = await verifyGuildAccess(guildId)
  if (!access) redirect("/servers")

  const { guild, hasBot } = access
  if (!hasBot) redirect("/servers")

  const iconUrl = guildIconUrl(guild.id, guild.icon, 64)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/80 px-5 py-3 backdrop-blur md:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/servers"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Voltar para servidores"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          {iconUrl ? (
            <Image src={iconUrl || "/placeholder.svg"} alt={`Ícone de ${guild.name}`} width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
              {guild.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <span className="truncate font-semibold tracking-tight">{guild.name}</span>
        </div>
        <LogoutButton />
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-6 md:flex-row md:px-8">
        <aside className="md:w-56 md:shrink-0">
          <DashboardNav guildId={guildId} />
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
