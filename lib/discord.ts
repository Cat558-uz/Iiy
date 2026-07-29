const DISCORD_API = "https://discord.com/api/v10"

export const OAUTH_SCOPES = ["identify", "guilds"]

export function getRedirectUri(origin: string): string {
  return `${origin}/api/auth/callback`
}

export function getAuthorizeUrl(origin: string, state: string): string {
  const clientId = process.env.DISCORD_CLIENT_ID
  const params = new URLSearchParams({
    client_id: clientId ?? "",
    redirect_uri: getRedirectUri(origin),
    response_type: "code",
    scope: OAUTH_SCOPES.join(" "),
    state,
    prompt: "consent",
  })
  return `https://discord.com/oauth2/authorize?${params.toString()}`
}

export async function exchangeCode(code: string, origin: string) {
  const body = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID ?? "",
    client_secret: process.env.DISCORD_CLIENT_SECRET ?? "",
    grant_type: "authorization_code",
    code,
    redirect_uri: getRedirectUri(origin),
  })

  const res = await fetch(`${DISCORD_API}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  })

  if (!res.ok) throw new Error(`Falha ao trocar o código: ${res.status}`)
  return (await res.json()) as { access_token: string; token_type: string }
}

export async function fetchDiscordUser(accessToken: string) {
  const res = await fetch(`${DISCORD_API}/users/@me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) throw new Error("Falha ao buscar usuário")
  return (await res.json()) as {
    id: string
    username: string
    global_name: string | null
    avatar: string | null
  }
}

export interface DiscordGuild {
  id: string
  name: string
  icon: string | null
  owner: boolean
  permissions: string
}

// Guilds do usuário via OAuth (onde ele tem acesso)
export async function fetchUserGuilds(accessToken: string): Promise<DiscordGuild[]> {
  const res = await fetch(`${DISCORD_API}/users/@me/guilds`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) return []
  return (await res.json()) as DiscordGuild[]
}

// Guilds onde o BOT está (via bot token)
export async function fetchBotGuildIds(): Promise<Set<string>> {
  const token = process.env.DISCORD_BOT_TOKEN
  if (!token) return new Set()
  const res = await fetch(`${DISCORD_API}/users/@me/guilds`, {
    headers: { Authorization: `Bot ${token}` },
  })
  if (!res.ok) return new Set()
  const guilds = (await res.json()) as { id: string }[]
  return new Set(guilds.map((g) => g.id))
}

export async function fetchGuildDetails(guildId: string) {
  const token = process.env.DISCORD_BOT_TOKEN
  if (!token) return null
  const res = await fetch(`${DISCORD_API}/guilds/${guildId}?with_counts=true`, {
    headers: { Authorization: `Bot ${token}` },
  })
  if (!res.ok) return null
  return (await res.json()) as {
    id: string
    name: string
    icon: string | null
    approximate_member_count?: number
    approximate_presence_count?: number
  }
}

export function guildIconUrl(id: string, icon: string | null, size = 128): string | null {
  if (!icon) return null
  const ext = icon.startsWith("a_") ? "gif" : "png"
  return `https://cdn.discordapp.com/icons/${id}/${icon}.${ext}?size=${size}`
}

export function userAvatarUrl(id: string, avatar: string | null): string {
  if (!avatar) {
    const idx = (BigInt(id) >> 22n) % 6n
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`
  }
  const ext = avatar.startsWith("a_") ? "gif" : "png"
  return `https://cdn.discordapp.com/avatars/${id}/${avatar}.${ext}?size=128`
}

// Permissão de administrador (bit 0x8)
export function canManageGuild(permissions: string): boolean {
  try {
    return (BigInt(permissions) & 0x8n) === 0x8n
  } catch {
    return false
  }
}
