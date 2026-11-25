import { Compass } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="text-center">
        <Compass className="w-24 h-24 text-amber-400 mx-auto mb-6" />

        <h1 className="text-5xl font-bold text-white mb-4">
          La Brújula del Saber
        </h1>

        <p className="text-xl text-slate-400 mb-8">
          Portal interactivo de Informática Educativa
        </p>

        <div className="inline-block bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full px-6 py-3">
          Entorno de desarrollo configurado correctamente
        </div>
      </div>
    </main>
  )
}

export default App

