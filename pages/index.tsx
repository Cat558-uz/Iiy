import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import ChartLine from '../components/ChartLine'
import ChartBar from '../components/ChartBar'

export default function Home() {
  return (
    <div className="main-container">
      <Sidebar />
      <main className="content">
        <Header />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartLine />
          <ChartBar />
        </div>

        <section className="mt-6">
          <div className="bg-white border border-slate-200 rounded p-4">
            <h3 className="text-sm font-medium mb-2">Tarefas recentes</h3>
            <ul className="text-sm text-slate-600">
              <li>- Implementado layout inicial</li>
              <li>- Gráficos de exemplo (Recharts)</li>
              <li>- Autenticação simples via localStorage</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
