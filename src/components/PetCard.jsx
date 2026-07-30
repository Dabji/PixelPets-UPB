import { Heart, ShoppingCart } from 'lucide-react'
import { RARITY_STYLES, formatPrice, getHealthColor } from '../constants/catalog'

/**
 * Caso de Uso 2 (Estudiante B) — Tarjeta de mascota.
 * Incluye badge de rareza con color por nivel y barra de salud verde/amarilla/roja.
 */
export default function PetCard({ pet }) {
  const rarity = RARITY_STYLES[pet.rarity] ?? RARITY_STYLES['Común']
  const health = getHealthColor(pet.health)

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-black/30 backdrop-blur transition duration-200 hover:-translate-y-1 hover:shadow-xl ${rarity.glow}`}
    >
      {/* Imagen + badge de rareza */}
      <div className="relative aspect-square overflow-hidden bg-slate-800/50">
        <img
          src={pet.image}
          alt={`Mascota digital ${pet.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ring-1 backdrop-blur ${rarity.badge}`}
        >
          {pet.rarity}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="truncate text-base font-semibold text-slate-50">{pet.name}</h3>
          <p className="text-xs text-slate-400">{pet.species}</p>
        </div>

        {/* Barra de salud */}
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-slate-400">
              <Heart size={13} className={health.text} />
              Salud
            </span>
            <span className={`font-semibold tabular-nums ${health.text}`}>{pet.health}%</span>
          </div>

          <div
            className="h-2 w-full overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-label={`Salud de ${pet.name}`}
            aria-valuenow={pet.health}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${health.bar}`}
              style={{ width: `${pet.health}%` }}
            />
          </div>
        </div>

        {/* Precio + acción */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="text-lg font-bold tabular-nums text-slate-50">
            {formatPrice(pet.price)}
          </span>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
          >
            <ShoppingCart size={14} />
            Adoptar
          </button>
        </div>
      </div>
    </article>
  )
}
