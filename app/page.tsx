import Image from "next/image"
import Link from "next/link"
import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"
import { BarChart3, ShieldCheck, Terminal, UserPlus, ScrollText } from "lucide-react"

const features = [
  { icon: BarChart3, title: "Estatísticas", desc: "Membros, mensagens e comandos em tempo real." },
  { icon: Terminal, title: "Comandos", desc: "Ative, desative e acompanhe cada comando." },
  { icon: ShieldCheck, title: "Moderação", desc: "Avisos, mutes, kicks e bans organizados." },
  { icon: UserPlus, title: "Boas-vindas", desc: "Mensagens automáticas e auto-cargos." },
  { icon: ScrollText, title: "Logs", desc: "Auditoria completa de eventos do servidor." },
]

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const session = await getSession()
  if (session) redirect("/servers")

  const { error } = await searchParams

  return (
    <main className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 py-4 md:px-8">
        <div className="flex items-center gap-2.5">
          <Image src="/bot-logo.png" alt="Logo do Iiy" width={36} height={36} className="rounded-lg" />
          <span className="text-lg font-semibold tracking-tight">Iiy</span>
        </div>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center px-5 py-10 text-center">
        <div className="w-full max-w-md flex flex-col items-center">
          <Image
            src="/bot-logo.png"
            alt="Mascote do bot Iiy"
            width={96}
            height={96}
            className="rounded-2xl mb-6"
            priority
          />
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
            O painel de controle do seu bot
          </h1>
          <p className="mt-3 text-muted-foreground leading-relaxed text-pretty">
            Gerencie estatísticas, comandos, moderação e boas-vindas de todos os seus servidores em um só lugar.
          </p>

          {error && (
            <p className="mt-4 w-full rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
              Não foi possível concluir o login com o Discord. Tente novamente.
            </p>
          )}

          <Link
            href="/api/auth/login"
            className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <DiscordIcon className="h-5 w-5" />
            Entrar com o Discord
          </Link>
          <p className="mt-3 text-xs text-muted-foreground">
            Só mostramos servidores onde você é administrador e o bot está presente.
          </p>
        </div>

        <div className="mt-14 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-5 text-left">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-medium">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-5 py-6 text-center text-xs text-muted-foreground">
        Iiy Dashboard — conectado ao seu bot via Discord OAuth
      </footer>
    </main>
  )
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.056c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419Z" />
    </svg>
  )
}
