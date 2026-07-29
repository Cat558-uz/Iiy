"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { StatPoint } from "@/lib/bot-data"

export function ActivityChart({ data }: { data: StatPoint[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="msgFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5865f2" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#5865f2" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            stroke="#9a9cae"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis stroke="#9a9cae" fontSize={12} tickLine={false} axisLine={false} width={48} />
          <Tooltip
            contentStyle={{
              background: "#14151f",
              border: "1px solid #262838",
              borderRadius: 12,
              color: "#e7e8ee",
              fontSize: 13,
            }}
            labelStyle={{ color: "#9a9cae" }}
            formatter={(value: number) => [value.toLocaleString("pt-BR"), "Mensagens"]}
          />
          <Area
            type="monotone"
            dataKey="messages"
            stroke="#5865f2"
            strokeWidth={2}
            fill="url(#msgFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
