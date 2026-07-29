// Camada de dados do bot.
//
// As estatísticas de tempo real, configurações de comandos, logs de moderação
// e afins normalmente vivem no SEU bot (app.py). Aqui centralizamos essas
// consultas. Se você definir a variável de ambiente BOT_API_URL apontando
// para o seu app.py, este módulo consome de lá; caso contrário, usa dados
// de demonstração determinísticos por servidor para a interface funcionar.

const BOT_API_URL = process.env.BOT_API_URL

export interface CommandConfig {
  name: string
  description: string
  category: "moderação" | "diversão" | "utilidade" | "música" | "config"
  enabled: boolean
  uses: number
}

export interface ModCase {
  id: string
  type: "aviso" | "mute" | "kick" | "ban"
  user: string
  moderator: string
  reason: string
  date: string
}

export interface LogEntry {
  id: string
  type: "join" | "leave" | "message_delete" | "role_update" | "command" | "config"
  actor: string
  detail: string
  date: string
}

export interface WelcomeConfig {
  enabled: boolean
  channel: string
  message: string
  autoRole: string | null
  dmEnabled: boolean
}

export interface StatPoint {
  label: string
  members: number
  messages: number
}

export interface GuildOverview {
  memberCount: number
  onlineCount: number
  messagesToday: number
  commandsToday: number
  uptime: string
  chart: StatPoint[]
}

// ----- helpers de demo determinística -----
function seed(guildId: string): number {
  let h = 0
  for (const c of guildId) h = (h * 31 + c.charCodeAt(0)) % 100000
  return h
}
function rand(s: number) {
  let x = Math.sin(s) * 10000
  return x - Math.floor(x)
}

async function tryBotApi<T>(path: string): Promise<T | null> {
  if (!BOT_API_URL) return null
  try {
    const res = await fetch(`${BOT_API_URL}${path}`, {
      headers: { Authorization: `Bearer ${process.env.BOT_API_SECRET ?? ""}` },
      cache: "no-store",
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export async function getOverview(guildId: string, realMembers?: number, realOnline?: number): Promise<GuildOverview> {
  const api = await tryBotApi<GuildOverview>(`/guilds/${guildId}/overview`)
  if (api) return api

  const s = seed(guildId)
  const members = realMembers ?? Math.floor(500 + rand(s) * 8000)
  const online = realOnline ?? Math.floor(members * (0.08 + rand(s + 1) * 0.15))
  const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
  const chart = days.map((label, i) => ({
    label,
    members: Math.floor(members - (6 - i) * (rand(s + i) * 20)),
    messages: Math.floor(200 + rand(s + i * 3) * 1800),
  }))
  return {
    memberCount: members,
    onlineCount: online,
    messagesToday: Math.floor(300 + rand(s + 7) * 4000),
    commandsToday: Math.floor(20 + rand(s + 8) * 400),
    uptime: "99.9%",
    chart,
  }
}

export async function getCommands(guildId: string): Promise<CommandConfig[]> {
  const api = await tryBotApi<CommandConfig[]>(`/guilds/${guildId}/commands`)
  if (api) return api
  const s = seed(guildId)
  const base: Omit<CommandConfig, "uses" | "enabled">[] = [
    { name: "ban", description: "Bane um membro do servidor", category: "moderação" },
    { name: "kick", description: "Expulsa um membro do servidor", category: "moderação" },
    { name: "mute", description: "Silencia um membro temporariamente", category: "moderação" },
    { name: "warn", description: "Aplica um aviso a um membro", category: "moderação" },
    { name: "clear", description: "Limpa mensagens de um canal", category: "utilidade" },
    { name: "play", description: "Toca uma música no canal de voz", category: "música" },
    { name: "skip", description: "Pula a música atual", category: "música" },
    { name: "help", description: "Mostra a lista de comandos", category: "utilidade" },
    { name: "meme", description: "Envia um meme aleatório", category: "diversão" },
    { name: "rank", description: "Mostra o nível do membro", category: "diversão" },
    { name: "setprefix", description: "Altera o prefixo do bot", category: "config" },
    { name: "avatar", description: "Mostra o avatar de um membro", category: "utilidade" },
  ]
  return base.map((c, i) => ({
    ...c,
    enabled: rand(s + i) > 0.15,
    uses: Math.floor(rand(s + i * 2) * 3000),
  }))
}

export async function getModCases(guildId: string): Promise<ModCase[]> {
  const api = await tryBotApi<ModCase[]>(`/guilds/${guildId}/moderation`)
  if (api) return api
  const s = seed(guildId)
  const types: ModCase["type"][] = ["aviso", "mute", "kick", "ban"]
  const users = ["ruidoso#1234", "spammer#0007", "troll#9999", "novato#4521", "bot_fake#0001", "usuario#3312"]
  const mods = ["admin#0001", "moderador#0042", "staff#1010"]
  const reasons = [
    "Spam no chat geral",
    "Linguagem ofensiva",
    "Divulgação não autorizada",
    "Comportamento tóxico",
    "Flood de mensagens",
    "Conta suspeita de bot",
  ]
  return Array.from({ length: 8 }).map((_, i) => ({
    id: `case-${1000 + i}`,
    type: types[Math.floor(rand(s + i) * types.length)],
    user: users[Math.floor(rand(s + i * 2) * users.length)],
    moderator: mods[Math.floor(rand(s + i * 3) * mods.length)],
    reason: reasons[Math.floor(rand(s + i * 4) * reasons.length)],
    date: new Date(Date.now() - i * 3600_000 * (2 + rand(s + i) * 30)).toISOString(),
  }))
}

export async function getLogs(guildId: string): Promise<LogEntry[]> {
  const api = await tryBotApi<LogEntry[]>(`/guilds/${guildId}/logs`)
  if (api) return api
  const s = seed(guildId)
  const types: LogEntry["type"][] = ["join", "leave", "message_delete", "role_update", "command", "config"]
  const detailByType: Record<LogEntry["type"], string[]> = {
    join: ["entrou no servidor"],
    leave: ["saiu do servidor"],
    message_delete: ["mensagem apagada em #geral", "mensagem apagada em #off-topic"],
    role_update: ["recebeu o cargo @Membro", "perdeu o cargo @Ativo"],
    command: ["executou /play", "executou /rank", "executou /help"],
    config: ["ativou o comando /meme", "alterou a mensagem de boas-vindas"],
  }
  const actors = ["joao#2211", "maria#8890", "admin#0001", "pedro#5566", "ana#7788"]
  return Array.from({ length: 14 }).map((_, i) => {
    const type = types[Math.floor(rand(s + i) * types.length)]
    const details = detailByType[type]
    return {
      id: `log-${2000 + i}`,
      type,
      actor: actors[Math.floor(rand(s + i * 2) * actors.length)],
      detail: details[Math.floor(rand(s + i * 3) * details.length)],
      date: new Date(Date.now() - i * 600_000 * (1 + rand(s + i))).toISOString(),
    }
  })
}

export async function getWelcomeConfig(guildId: string): Promise<WelcomeConfig> {
  const api = await tryBotApi<WelcomeConfig>(`/guilds/${guildId}/welcome`)
  if (api) return api
  return {
    enabled: true,
    channel: "boas-vindas",
    message: "Bem-vindo(a) {user} ao {server}! Você é o membro número {count}.",
    autoRole: "Membro",
    dmEnabled: false,
  }
}
