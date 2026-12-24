import { ArrowDownWideNarrow, ArrowUpNarrowWide, ListRestart } from 'lucide-react'
import { SORT_OPTIONS } from '../constants/catalog'

const OPTIONS = [
  { value: SORT_OPTIONS.DEFAULT, label: 'Destacados', icon: ListRestart },
  { value: SORT_OPTIONS.PRICE_ASC, label: 'Menor precio', icon: ArrowUpNarrowWide },
  { value: SORT_OPTIONS.PRICE_DESC, label: 'Mayor precio', icon: ArrowDownWideNarrow },
]

/**
 * Caso de Uso 2 (Estudiante B) — Ordenamiento interactivo por precio.
 * Grupo de botones tipo "segmented control" con estado activo visible.
 */
export default function SortControl({ value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Ordenar mascotas por precio"
      className="inline-flex rounded-xl border border-slate-700/70 bg-slate-900/70 p-1"
    >
      {OPTIONS.map(({ value: option, label, icon: Icon }) => {
        const isActive = value === option

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-label={label}
            title={label}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
              isActive
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Icon size={15} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
