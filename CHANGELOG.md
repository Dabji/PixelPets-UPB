# 📦 Changelog

Los cambios relevantes de **PixelPets** se documentan en este archivo.

---

## [v1.0.0] - 2026-12-23

### 🚀 Primera versión estable

### ✨ Incluye

- Catálogo de 12 mascotas con imagen, especie, rareza, salud y precio.
- Búsqueda por nombre en tiempo real y filtros combinados por especie y rareza.
- Orden por precio, de menor a mayor o de mayor a menor, sobre lo ya filtrado.
- Diseño adaptable, de una columna en móvil a cuatro en escritorio.

### 🔧 Corregido desde el Sprint

- Se retiró el botón «Adoptar», que no hacía nada y quedaba fuera del alcance.
- Cada tarjeta muestra el identificador de la mascota.
- El precio se expresa en monedas virtuales, no en pesos colombianos.
- Los botones de orden tienen nombre accesible también en móvil.
- Se actualizaron dependencias con alertas de seguridad.

### 🚢 Despliegue

- GitHub Actions compila cada Pull Request y publica `main` en GitHub Pages. Sustituye al comando `npm run deploy`.

### 📖 Presentación

- README con demostración, arquitectura y resumen en inglés.
- Guía de aprendizaje, guía de contribución, código de conducta y política de seguridad.
- Licencia MIT.

[v1.0.0]: https://github.com/Dabji/PixelPets-UPB/releases/tag/v1.0.0
