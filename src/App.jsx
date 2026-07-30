import { useMemo, useState } from 'react'
import { Gamepad2, SearchX } from 'lucide-react'

import SearchBar from './components/SearchBar'
import FilterBar from './components/FilterBar'
import SortControl from './components/SortControl'
import PetCard from './components/PetCard'

import petsData from './data/pets.json'
import { SORT_OPTIONS } from './constants/catalog'

export default function App() {
  // Caso de Uso 1 — búsqueda + filtros
  const [query, setQuery] = useState('')
  const [species, setSpecies] = useState('all')
  const [rarity, setRarity] = useState('all')

  // Caso de Uso 2 — ordenamiento
  const [sort, setSort] = useState(SORT_OPTIONS.DEFAULT)

  const isFiltered = query !== '' || species !== 'all' || rarity !== 'all'

  const resetFilters = () => {
    setQuery('')
    setSpecies('all')
    setRarity('all')
  }

  const visiblePets = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    const filtered = petsData.filter((pet) => {
      const matchesName = pet.name.toLowerCase().includes(normalizedQuery)
      const matchesSpecies = species === 'all' || pet.species === species
      const matchesRarity = rarity === 'all' || pet.rarity === rarity

      return matchesName && matchesSpecies && matchesRarity
    })

    // Copia antes de ordenar: sort() muta el arreglo original.
    if (sort === SORT_OPTIONS.PRICE_ASC) return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === SORT_OPTIONS.PRICE_DESC) return [...filtered].sort((a, b) => b.price - a.price)

    return filtered
  }, [query, species, rarity, sort])

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 ring-1 ring-indigo-400/30">
            <Gamepad2 size={20} className="text-indigo-400" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-50 sm:text-xl">
              Pixel<span className="text-indigo-400">Pets</span>
            </h1>
            <p className="text-xs text-slate-400">Vitrina digital de mascotas coleccionables</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Panel de controles */}
        <section
          aria-label="Controles del catálogo"
          className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-lg shadow-black/20 backdrop-blur sm:p-5"
        >
          <div className="flex flex-col gap-4">
            <SearchBar value={query} onChange={setQuery} />

            <FilterBar
              species={species}
              rarity={rarity}
              onSpeciesChange={setSpecies}
              onRarityChange={setRarity}
              onReset={resetFilters}
              isFiltered={isFiltered}
            />
          </div>
        </section>

        {/* Resumen + ordenamiento */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            <span className="font-semibold text-slate-100">{visiblePets.length}</span>{' '}
            {visiblePets.length === 1 ? 'mascota encontrada' : 'mascotas encontradas'}
            <span className="text-slate-600"> / {petsData.length} en total</span>
          </p>

          <SortControl value={sort} onChange={setSort} />
        </div>

        {/* Grid responsivo */}
        {visiblePets.length > 0 ? (
          <section
            aria-label="Catálogo de mascotas"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visiblePets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </section>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-800 py-16 text-center">
            <SearchX size={36} className="text-slate-600" />
            <p className="font-medium text-slate-300">No encontramos mascotas con esos criterios</p>
            <p className="max-w-sm text-sm text-slate-500">
              Prueba con otro nombre o ajusta los filtros de especie y rareza.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-1 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        PixelPets MVP — Universidad Pontificia Bolivariana
      </footer>
    </div>
  )
}
