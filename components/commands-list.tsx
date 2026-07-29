"use client"

import { useState, useTransition } from "react"
import type { CommandConfig } from "@/lib/bot-data"
import { toggleCommand } from "@/app/dashboard/[guildId]/actions"
import { formatNumber } from "@/lib/utils"

const categoryStyles: Record<CommandConfig["category"], string> = {
  moderação: "bg-destructive/15 text-destructive",
  diversão: "bg-warning/15 text-warning",
  utilidade: "bg-primary/15 text-primary",
  música: "bg-success/15 text-success",
  config: "bg-muted text-muted-foreground",
}

export function CommandsList({
  guildId,
  commands,
}: {
  guildId: string
  commands: CommandConfig[]
}) {
  const [items, setItems] = useState(commands)
  const [filter, setFilter] = useState<"todos" | CommandConfig["category"]>("todos")
  const [isPending, startTransition] = useTransition()

  const categories = Array.from(new Set(commands.map((c) => c.category)))
  const filtered = filter === "todos" ? items : items.filter((c) => c.category === filter)

  function onToggle(name: string, next: boolean) {
    setItems((prev) => prev.map((c) => (c.name === name ? { ...c, enabled: next } : c)))
    startTransition(async () => {
      const res = await toggleCommand(guildId, name, next)
      if (!res.ok) {
        // reverte em caso de erro
        setItems((prev) => prev.map((c) => (c.name === name ? { ...c, enabled: !next } : c)))
      }
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <FilterChip active={filter === "todos"} onClick={() => setFilter("todos")}>
          Todos
        </FilterChip>
        {categories.map((cat) => (
          <FilterChip key={cat} active={filter === cat} onClick={() => setFilter(cat)}>
            {cat}
          </FilterChip>
        ))}
      </div>

      <ul className="flex flex-col gap-2">
        {filtered.map((cmd) => (
          <li
            key={cmd.name}
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <code className="font-mono text-sm font-medium">/{cmd.name}</code>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${categoryStyles[cmd.category]}`}
                >
                  {cmd.category}
                </span>
              </div>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">{cmd.description}</p>
            </div>
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
              {formatNumber(cmd.uses)} usos
            </span>
            <Toggle
              checked={cmd.enabled}
              disabled={isPending}
              onChange={(v) => onToggle(cmd.name, v)}
              label={`Ativar comando ${cmd.name}`}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
      }`}
    >
      {children}
    </button>
  )
}

function Toggle({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
        checked ? "bg-primary" : "bg-muted"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  )
}
