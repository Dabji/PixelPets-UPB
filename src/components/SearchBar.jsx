import { Search, X } from 'lucide-react'

/**
 * Caso de Uso 1 (Estudiante A) — Búsqueda por nombre en tiempo real.
 * Componente controlado: el estado vive en App.jsx.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
        aria-hidden="true"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar mascota por nombre..."
        aria-label="Buscar mascota por nombre"
        className="w-full rounded-xl border border-slate-700/70 bg-slate-900/70 py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder:text-slate-500 shadow-inner shadow-black/20 outline-none transition focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/30"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpiar búsqueda"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-500 transition hover:bg-slate-800 hover:text-slate-200"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
