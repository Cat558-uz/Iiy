import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const data = [
  { name: 'Produto A', pv: 2400 },
  { name: 'Produto B', pv: 1398 },
  { name: 'Produto C', pv: 9800 },
  { name: 'Produto D', pv: 3908 }
]

export default function ChartBar() {
  return (
    <div className="w-full h-64 bg-white border border-slate-200 rounded p-4">
      <h3 className="text-sm font-medium mb-2">Vendas por produto</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="pv" fill="#059669" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
