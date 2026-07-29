import { cookies } from "next/headers"
import crypto from "crypto"

const COOKIE_NAME = "iiy_session"
const MAX_AGE = 60 * 60 * 24 * 7 // 7 dias

export interface SessionUser {
  id: string
  username: string
  globalName: string | null
  avatar: string | null
  accessToken: string
}

function getSecret(): string {
  return process.env.SESSION_SECRET || "dev-insecure-secret-change-me"
}

function sign(value: string): string {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("hex")
}

export function encodeSession(user: SessionUser): string {
  const payload = Buffer.from(JSON.stringify(user)).toString("base64url")
  const sig = sign(payload)
  return `${payload}.${sig}`
}

export function decodeSession(token: string | undefined): SessionUser | null {
  if (!token) return null
  const [payload, sig] = token.split(".")
  if (!payload || !sig) return null
  if (sign(payload) !== sig) return null
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionUser
  } catch {
    return null
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies()
  return decodeSession(store.get(COOKIE_NAME)?.value)
}

export async function setSession(user: SessionUser): Promise<void> {
  const store = await cookies()
  store.set(COOKIE_NAME, encodeSession(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  })
}

export async function clearSession(): Promise<void> {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}
