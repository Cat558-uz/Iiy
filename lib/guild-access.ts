import { getSession } from "@/lib/session"
import { fetchUserGuilds, fetchBotGuildIds, canManageGuild, type DiscordGuild } from "@/lib/discord"

export interface GuildAccess {
  guild: DiscordGuild
  hasBot: boolean
}

// Garante que o usuário logado administra o servidor informado.
// Retorna null quando não tem acesso (o caller deve redirecionar).
export async function verifyGuildAccess(guildId: string): Promise<GuildAccess | null> {
  const session = await getSession()
  if (!session) return null

  const [guilds, botGuildIds] = await Promise.all([
    fetchUserGuilds(session.accessToken),
    fetchBotGuildIds(),
  ])

  const guild = guilds.find((g) => g.id === guildId)
  if (!guild) return null
  if (!guild.owner && !canManageGuild(guild.permissions)) return null

  return { guild, hasBot: botGuildIds.has(guildId) }
}
