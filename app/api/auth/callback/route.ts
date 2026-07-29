import { NextResponse, type NextRequest } from "next/server"
import { exchangeCode, fetchDiscordUser } from "@/lib/discord"
import { encodeSession, type SessionUser } from "@/lib/session"

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin
  const code = req.nextUrl.searchParams.get("code")
  const state = req.nextUrl.searchParams.get("state")
  const savedState = req.cookies.get("oauth_state")?.value

  if (!code || !state || state !== savedState) {
    return NextResponse.redirect(`${origin}/?error=oauth`)
  }

  try {
    const token = await exchangeCode(code, origin)
    const user = await fetchDiscordUser(token.access_token)

    const session: SessionUser = {
      id: user.id,
      username: user.username,
      globalName: user.global_name,
      avatar: user.avatar,
      accessToken: token.access_token,
    }

    const res = NextResponse.redirect(`${origin}/servers`)
    res.cookies.set("iiy_session", encodeSession(session), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
    res.cookies.delete("oauth_state")
    return res
  } catch (e) {
    console.log("[v0] OAuth callback error:", (e as Error).message)
    return NextResponse.redirect(`${origin}/?error=oauth`)
  }
}
