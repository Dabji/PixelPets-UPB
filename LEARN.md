# 🎓 Aprende con PixelPets / Learn with PixelPets

> **ES:** Guía de estudio del repositorio: el reto, las decisiones y ejercicios para practicar.
> **EN:** A study guide to this repository: the challenge, the decisions and exercises to practice.

---

# 🇪🇸 Español

**PixelPets** es una vitrina de mascotas digitales hecha por dos estudiantes de la **Universidad Pontificia Bolivariana (UPB)** en un ejercicio de Scrum. Es pequeña a propósito: se lee completa en una tarde. Conviene conocer lo básico de JavaScript y React.

## 🎯 El reto

> ¿Cómo encontrar una mascota concreta sin recorrer toda la lista?

## Paso 1: Un solo lugar para el estado

Abre [`src/App.jsx`](src/App.jsx). La búsqueda, los filtros y el orden viven ahí; [`SearchBar`](src/components/SearchBar.jsx), [`FilterBar`](src/components/FilterBar.jsx) y [`SortControl`](src/components/SortControl.jsx) solo muestran un valor y avisan cuando cambia.

> **Aprendizaje clave:** si varios componentes dependen del mismo dato, súbelo a su padre común.

## Paso 2: Calcular en vez de guardar

La lista visible no es otro estado. Se calcula con `useMemo` a partir del catálogo y de lo que eligió la persona.

> **Aprendizaje clave:** lo que se puede calcular no se guarda; así nunca queda desactualizado.

## Paso 3: Ordenar sin romper el original

`sort()` modifica el arreglo sobre el que se llama. Aquí `filter()` ya devuelve uno nuevo, y el código además ordena una copia, `[...filtered]`: así sigue siendo seguro aunque alguien cambie el paso anterior.

> **Aprendizaje clave:** cambiar datos compartidos produce errores que aparecen lejos de su causa.

## Paso 4: Que el color no sea la única pista

La barra de salud de [`PetCard`](src/components/PetCard.jsx) cambia de color, pero también muestra el porcentaje y usa `role="progressbar"`.

> **Aprendizaje clave:** la información debe llegar a quien no distingue colores o usa un lector de pantalla.

## Paso 5: Publicar en una subruta

GitHub Pages sirve el sitio en `/PixelPets-UPB/`, no en la raíz. La opción `base` de [`vite.config.js`](vite.config.js) ajusta las rutas y [`deploy.yml`](.github/workflows/deploy.yml) publica cada cambio de `main`.

> **Aprendizaje clave:** que funcione en `localhost` no significa que funcione publicado.

## 🧪 Ejercicios

1. Añade una mascota de una especie nueva y haz que aparezca en el filtro.
2. Ordena `petsData` directamente con `sort()`, vuelve a «Destacados» y explica qué pasó.
3. Haz que la búsqueda por nombre ignore las tildes. Pista: `normalize('NFD')`.
4. Agrega el orden por salud sin tocar `PetCard`.
5. Guarda los filtros en la URL para poder compartir una búsqueda.

## 📚 Para seguir

- El [README](README.md) cuenta qué hace el proyecto y cómo ejecutarlo.
- El [documento de Scrum](docs/scrum/pivote-2026-20.md) recoge backlog, eventos, estimaciones y retrospectiva.

---

---

# 🇺🇸 English

**PixelPets** is a digital pet showcase built by two students at **Universidad Pontificia Bolivariana (UPB)**, Colombia, as a Scrum exercise. It is small on purpose: you can read all of it in an afternoon. Basic JavaScript and React are enough.

## 🎯 The challenge

> How do you find one specific pet without scrolling through the whole list?

## Step 1: One home for state

Search, filters and sorting live in [`src/App.jsx`](src/App.jsx). The controls only show a value and report changes.

> **Key takeaway:** when several components need the same data, lift it to their common parent.

## Step 2: Compute instead of storing

The visible list is not another piece of state. `useMemo` derives it from the catalog and the current choices.

> **Key takeaway:** do not store what you can compute, and it will never be out of date.

## Step 3: Sort without breaking the original

`sort()` changes the array it is called on. Here `filter()` already returns a new one, and the code also sorts a copy, `[...filtered]`, so it stays safe even if the previous step changes.

> **Key takeaway:** mutating shared data causes bugs that show up far from their source.

## Step 4: Do not rely on color alone

The health bar changes color, but it also shows the percentage and uses `role="progressbar"`.

> **Key takeaway:** information must reach people who cannot tell colors apart or who use a screen reader.

## Step 5: Publish under a subpath

GitHub Pages serves the site from `/PixelPets-UPB/`. The `base` option in [`vite.config.js`](vite.config.js) fixes the paths and [`deploy.yml`](.github/workflows/deploy.yml) publishes every change to `main`.

> **Key takeaway:** working on `localhost` does not mean working in production.

## 🧪 Exercises

1. Add a pet of a new species and make it show up in the filter.
2. Sort `petsData` directly with `sort()`, go back to “Destacados” and explain what happened.
3. Search pet names without caring about accents. Hint: `normalize('NFD')`.
4. Add sorting by health without touching `PetCard`.
5. Keep the filters in the URL so a search can be shared.

## 📚 Keep going

- The [README](README.md) has an English summary and how to run the project.
- The [Scrum document](docs/scrum/pivote-2026-20.md), in Spanish, covers the backlog, events, estimates and retrospective.
