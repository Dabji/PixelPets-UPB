/**
 * Constantes compartidas del catálogo.
 * Centralizar aquí evita desincronización entre filtros, badges y ordenamiento.
 */

export const SPECIES = ['Perro', 'Gato', 'Dragón', 'Fénix', 'Conejo']

export const RARITIES = ['Común', 'Raro', 'Épico', 'Legendario']

/** Clases Tailwind por nivel de rareza (badge de la PetCard). */
export const RARITY_STYLES = {
  Común: {
    badge: 'bg-slate-700/60 text-slate-200 ring-slate-500/40',
    glow: 'hover:border-slate-500/60',
  },
  Raro: {
    badge: 'bg-sky-500/15 text-sky-300 ring-sky-400/40',
    glow: 'hover:border-sky-400/60 hover:shadow-sky-500/10',
  },
  Épico: {
    badge: 'bg-fuchsia-500/15 text-fuchsia-300 ring-fuchsia-400/40',
    glow: 'hover:border-fuchsia-400/60 hover:shadow-fuchsia-500/20',
  },
  Legendario: {
    badge: 'bg-amber-500/15 text-amber-300 ring-amber-400/50',
    glow: 'hover:border-amber-400/70 hover:shadow-amber-500/20',
  },
}

export const SORT_OPTIONS = {
  DEFAULT: 'default',
  PRICE_ASC: 'price-asc',
  PRICE_DESC: 'price-desc',
}

/** Formatea el precio como moneda local (COP, sin decimales). */
export const formatPrice = (value) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value)

/** Devuelve el color de la barra de salud según el porcentaje. */
export const getHealthColor = (health) => {
  if (health >= 70) return { bar: 'bg-emerald-500', text: 'text-emerald-400' }
  if (health >= 35) return { bar: 'bg-amber-500', text: 'text-amber-400' }
  return { bar: 'bg-rose-500', text: 'text-rose-400' }
}
