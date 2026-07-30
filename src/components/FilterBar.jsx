import { PawPrint, Sparkles, RotateCcw } from 'lucide-react'
import { SPECIES, RARITIES } from '../constants/catalog'

/**
 * Caso de Uso 1 (Estudiante A) — Filtros combinados por Especie y Rareza.
 * Ambos filtros se aplican en conjunto (AND) junto con la búsqueda por nombre.
 */
export default function FilterBar({
  species,
  rarity,
  onSpeciesChange,
  onRarityChange,
  onReset,
  isFiltered,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <Select
        id="filter-species"
        label="Especie"
        icon={<PawPrint size={14} />}
        value={species}
        onChange={onSpeciesChange}
        options={SPECIES}
        allLabel="Todas las especies"
      />

      <Select
        id="filter-rarity"
        label="Rareza"
        icon={<Sparkles size={14} />}
        value={rarity}
        onChange={onRarityChange}
        options={RARITIES}
        allLabel="Todas las rarezas"
      />

      <button
        type="button"
        onClick={onReset}
        disabled={!isFiltered}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <RotateCcw size={15} />
        Limpiar
      </button>
    </div>
  )
}

function Select({ id, label, icon, value, onChange, options, allLabel }) {
  return (
    <div className="flex-1">
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-400"
      >
        {icon}
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/30"
      >
        <option value="all">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}
