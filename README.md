<div align="center">

<img src="public/favicon.svg" alt="Logo de PixelPets" width="110" />

# PixelPets

**Vitrina digital de mascotas coleccionables**

Busca por nombre, filtra por especie y rareza, ordena por precio y encuentra tu mascota ideal.

<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
<img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
<img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
<a href="https://github.com/Dabji/PixelPets-UPB/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/Dabji/PixelPets-UPB/deploy.yml?branch=main&style=for-the-badge&label=Deploy" alt="Estado del despliegue" /></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/Licencia-MIT-F2C14E?style=for-the-badge" alt="Licencia MIT" /></a>

### 🌐 [Abrir PixelPets](https://dabji.github.io/PixelPets-UPB/)

<img src="docs/media/demo.gif" alt="Recorrido: búsqueda por nombre, filtros por especie y rareza, y orden por precio" width="800" />

[🐾 Qué es](#-qué-es) · [📸 Galería](#-galería) · [🧱 Arquitectura](#-arquitectura) · [🔧 Cómo se hizo](#-cómo-se-hizo) · [🚀 Pruébalo](#-pruébalo-en-tu-equipo) · [👥 Equipo](#-equipo) · [🇺🇸 English](#-english)

</div>

---

## 🐾 Qué es

A los clientes de PixelPets, una tienda ficticia, les abruma ver todas las mascotas en una sola lista desordenada. Esta vitrina les permite llegar a la que buscan en pocos pasos.

La construyeron dos estudiantes de la **Universidad Pontificia Bolivariana (UPB)** como ejercicio práctico de Scrum: un Sprint, dos historias de usuario y un producto publicado.

|                            |                                                                          |
| -------------------------- | ------------------------------------------------------------------------ |
| 🔎 **Búsqueda**            | Por nombre, mientras escribes y sin distinguir mayúsculas                |
| 🧬 **Filtros combinados**  | Cinco especies y cuatro niveles de rareza, junto con la búsqueda         |
| 💰 **Orden por precio**    | De menor a mayor o al revés, sobre lo que ya filtraste                   |
| ❤️ **Estado de salud**     | Barra verde, ámbar o roja, siempre con su porcentaje                     |
| 📱 **Diseño adaptable**    | De una columna en móvil a cuatro en escritorio                           |

> [!NOTE]
> Es una vitrina, no una tienda: no hay carrito, pagos ni cuentas. Las 12 mascotas y sus precios son datos de prueba.

## 📸 Galería

<table>
<tr>
<td align="center" width="50%"><img src="docs/media/vitrina.webp" alt="Catálogo completo en escritorio" /><br /><sub>Catálogo completo</sub></td>
<td align="center" width="50%"><img src="docs/media/filtros.webp" alt="Búsqueda, filtro de rareza y orden aplicados a la vez" /><br /><sub>Búsqueda, filtro y orden a la vez</sub></td>
</tr>
</table>

<details>
<summary><b>📱 En el móvil y sin resultados</b></summary>

<table>
<tr>
<td align="center" width="25%"><img src="docs/media/movil.webp" alt="Controles en móvil" /><br /><sub>Controles</sub></td>
<td align="center" width="25%"><img src="docs/media/movil-tarjeta.webp" alt="Tarjeta de mascota en móvil" /><br /><sub>Tarjeta</sub></td>
<td align="center" width="50%"><img src="docs/media/estado-vacio.webp" alt="Mensaje cuando ninguna mascota coincide" /><br /><sub>Sin resultados</sub></td>
</tr>
</table>

</details>

## 🧱 Arquitectura

Todo ocurre en el navegador. `App.jsx` guarda lo que eligió la persona y calcula la lista visible; los demás componentes solo la muestran.

```mermaid
flowchart LR
  controles["🎛️ Controles<br/>SearchBar · FilterBar · SortControl"] -->|"avisan del cambio"| app
  datos[("📄 pets.json<br/>12 mascotas")] --> app
  app["🧠 App.jsx<br/>busca → filtra → ordena"] -->|"lista visible"| tarjetas["🃏 PetCard"]
  catalogo["🎨 catalog.js<br/>especies, rarezas, colores y formatos"] --> controles
  catalogo --> tarjetas
```

<details>
<summary><b>📁 Estructura de carpetas</b></summary>

```text
src/
├── App.jsx         Estado, búsqueda, filtros y orden
├── components/     SearchBar · FilterBar · SortControl · PetCard
├── constants/      Especies, rarezas, colores y formatos
└── data/           Catálogo de mascotas
docs/
├── media/          Capturas y demostración
└── scrum/          Documento del Sprint
```

</details>

## 🧰 Tecnologías

| Pieza    | Elección                      | Para qué                                        |
| -------- | ----------------------------- | ----------------------------------------------- |
| Interfaz | React 18                      | Componentes y estado                            |
| Estilos  | Tailwind CSS 4 · Lucide       | Diseño adaptable e iconos                       |
| Entorno  | Vite 6                        | Desarrollo y compilación                        |
| Avatares | [DiceBear](https://www.dicebear.com/) | Una imagen distinta por mascota         |
| Entrega  | GitHub Actions · GitHub Pages | Compila cada PR y publica cada cambio de `main` |

## 🔧 Cómo se hizo

Un Sprint simulado de 12 días, en el que cada hora de clase contaba como un día. El backlog, los eventos, las estimaciones y la retrospectiva están en el [documento de Scrum](docs/scrum/pivote-2026-20.md).

**Decisiones que marcaron el resultado**

- **La lista visible se calcula, no se guarda.** Así nunca queda desactualizada respecto a los filtros.
- **El catálogo original no se toca.** Filtrar y ordenar trabajan sobre arreglos nuevos, así que «Destacados» siempre recupera el orden inicial.
- **Una sola fuente para especies, rarezas y colores.** Los filtros y las tarjetas no pueden contradecirse.
- **El color nunca va solo.** La salud lleva porcentaje y la rareza lleva texto.

## 🚀 Pruébalo en tu equipo

Necesitas **Node.js 22** o superior.

```bash
git clone https://github.com/Dabji/PixelPets-UPB.git
cd PixelPets-UPB
npm ci
npm run dev
```

Abre <http://localhost:5173/PixelPets-UPB/>. Los avatares necesitan conexión a internet.

| Comando           | Qué hace                         |
| ----------------- | -------------------------------- |
| `npm run dev`     | Servidor de desarrollo           |
| `npm run build`   | Compila el sitio en `dist/`      |
| `npm run preview` | Sirve en local lo ya compilado   |

¿Quieres estudiar el código o proponer un cambio? Empieza por [LEARN.md](LEARN.md) o por la [guía de contribución](CONTRIBUTING.md).

## 👥 Equipo

<table><tr>
<td align="center" width="220"><a href="https://github.com/josemora090525"><img src="https://github.com/josemora090525.png?size=120" width="64" alt="josemora090525" /><br /><sub><b>Jose David Mora</b></sub></a><br /><sub>Product Owner · Búsqueda y filtros</sub></td>
<td align="center" width="220"><a href="https://github.com/Dabji"><img src="https://github.com/Dabji.png?size=120" width="64" alt="Dabji" /><br /><sub><b>Juan David Ordoñez</b></sub></a><br /><sub>Scrum Master · Tarjetas y orden</sub></td>
</tr></table>

## 📄 Licencia

Código bajo [licencia MIT](LICENSE). Los avatares los genera DiceBear y tienen [sus propias condiciones](https://www.dicebear.com/licenses/). Proyecto académico de la Universidad Pontificia Bolivariana (UPB).

---

<div align="center">

## 🇺🇸 English

</div>

**PixelPets** is a digital showcase of collectible pets, built by two students at Universidad Pontificia Bolivariana, Colombia, as a hands-on Scrum exercise: one Sprint, two user stories and a published product. **[Open the live site](https://dabji.github.io/PixelPets-UPB/)** (in Spanish).

- 🔎 **Search** by name as you type, ignoring case
- 🧬 **Combined filters** for five species and four rarity levels
- 💰 **Sort by price** in either direction, on top of the current filters
- ❤️ **Health bar** in green, amber or red, always with its percentage
- 📱 **Responsive**, from one column on mobile to four on desktop

It is a showcase, not a store: there is no cart, payment or account, and the 12 pets are sample data.

**Engineering highlights**

- The visible list is computed from the catalog and the current choices, never stored.
- Filtering and sorting work on new arrays, so the original catalog order is preserved.
- Species, rarities and colors come from a single file shared by filters and cards.
- GitHub Actions builds every pull request and publishes `main` to GitHub Pages.

**Run it:** `npm ci && npm run dev` with Node.js 22 or later, then open <http://localhost:5173/PixelPets-UPB/>. To study the code, start with [LEARN.md](LEARN.md).

Code under the [MIT License](LICENSE). Avatars are generated by DiceBear under [their own terms](https://www.dicebear.com/licenses/).
