import { NextResponse, type NextRequest } from "next/server"
import { getAuthorizeUrl } from "@/lib/discord"
import crypto from "crypto"

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin
  const state = crypto.randomBytes(16).toString("hex")
  const url = getAuthorizeUrl(origin, state)

  const res = NextResponse.redirect(url)
  res.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  })
  return res
}
