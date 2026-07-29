import { NextResponse, type NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  const res = NextResponse.redirect(`${req.nextUrl.origin}/`, { status: 303 })
  res.cookies.delete("iiy_session")
  return res
}
