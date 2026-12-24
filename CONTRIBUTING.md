# 🤝 Cómo contribuir / Contributing

---

# 🇪🇸 Español

Gracias por tu interés. **PixelPets** es un proyecto académico de la UPB y su Sprint ya terminó. Aun así, son bienvenidas las correcciones, las mejoras de documentación y las preguntas.

## Antes de empezar

- Para un error o una idea, abre un [issue](https://github.com/Dabji/PixelPets-UPB/issues/new/choose).
- Una vulnerabilidad **no** va en un issue: sigue la [política de seguridad](SECURITY.md).
- Al participar aceptas el [código de conducta](CODE_OF_CONDUCT.md).

## Flujo de trabajo

1. Haz un _fork_ y crea una rama desde `develop`: `feat/…`, `fix/…` o `docs/…`.
2. Escribe los commits con [Conventional Commits](https://www.conventionalcommits.org/es/): `fix(catalog): corregir …`.
3. Comprueba el cambio con `npm ci` y `npm run build`, y pruébalo en el navegador.
4. Abre el Pull Request hacia `develop`, no hacia `main`. Lo que llega a `main` se publica.

## Reglas del código

- El estado de búsqueda, filtros y orden vive en `src/App.jsx`. Los componentes reciben valores y avisan de cambios.
- Especies, rarezas, colores y formatos salen de `src/constants/catalog.js`. No los repitas en un componente.
- No modifiques `petsData`: ordena siempre una copia, porque `sort()` cambia el arreglo sobre el que se llama.
- Un botón que solo muestra un icono necesita `aria-label`.

## Añadir una mascota

Agrega un registro a `src/data/pets.json` con un `id` único, `price` numérico y `health` entre 0 y 100. Si la especie o la rareza es nueva, añádela también en `src/constants/catalog.js`.

---

---

# 🇺🇸 English

Thanks for your interest. **PixelPets** is an academic project at UPB and its Sprint is over, but fixes, documentation improvements and questions are welcome.

1. Open an [issue](https://github.com/Dabji/PixelPets-UPB/issues/new/choose) for bugs and ideas. Report vulnerabilities through the [security policy](SECURITY.md) instead.
2. Fork the repository and branch from `develop`: `feat/…`, `fix/…`, `docs/…`.
3. Use [Conventional Commits](https://www.conventionalcommits.org/).
4. Run `npm ci` and `npm run build`, and try your change in the browser.
5. Open the pull request against `develop`. Whatever reaches `main` is published.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
