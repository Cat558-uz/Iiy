"use server"

import { verifyGuildAccess } from "@/lib/guild-access"
import { revalidatePath } from "next/cache"

const BOT_API_URL = process.env.BOT_API_URL

async function forwardToBot(path: string, body: unknown): Promise<boolean> {
  if (!BOT_API_URL) return true // sem API configurada: sucesso silencioso (modo demo)
  try {
    const res = await fetch(`${BOT_API_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.BOT_API_SECRET ?? ""}`,
      },
      body: JSON.stringify(body),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function toggleCommand(guildId: string, name: string, enabled: boolean) {
  const access = await verifyGuildAccess(guildId)
  if (!access || !access.hasBot) return { ok: false, error: "Sem permissão" }

  const ok = await forwardToBot(`/guilds/${guildId}/commands/${name}`, { enabled })
  if (!ok) return { ok: false, error: "Falha ao atualizar no bot" }

  revalidatePath(`/dashboard/${guildId}/comandos`)
  return { ok: true }
}

export async function saveWelcomeConfig(
  guildId: string,
  config: {
    enabled: boolean
    channel: string
    message: string
    autoRole: string | null
    dmEnabled: boolean
  },
) {
  const access = await verifyGuildAccess(guildId)
  if (!access || !access.hasBot) return { ok: false, error: "Sem permissão" }

  const ok = await forwardToBot(`/guilds/${guildId}/welcome`, config)
  if (!ok) return { ok: false, error: "Falha ao salvar no bot" }

  revalidatePath(`/dashboard/${guildId}/boas-vindas`)
  return { ok: true }
}
