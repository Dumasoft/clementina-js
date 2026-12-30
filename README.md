# clementina-js

Librería de TypeScript con el código de navegador que comparten **HISPT**, **DumaSoft** y **BookRiders**: menús, notas,
calendarios, permisos del admin, gráficas y tareas.

## Cómo la usan los proyectos

No se publica en npm. Cada proyecto importa el código fuente desde la carpeta de al lado y webpack lo mete en su JS:

```
Dumasoft/
├── clementina-js/
├── project-hispt/        → src/core/hispt.ts
├── project-dumasoft/     → src/core/duma.soft.ts
└── project-bookriders/   → src/core/book.riders.ts
```

```typescript
import {DumaSoft} from '../../../../clementina-js/src/core/duma.soft'

new DumaSoft('DumaSoft')
```

El código está en `src/core`: `elements` (piezas de la página), `notes` y `library` (BookRiders) y `util` (peticiones y
funciones comunes). Los tests, en `test`, arrancan cada aplicación completa con un servidor simulado.

Al compilar un proyecto se usa lo que haya en esta carpeta en ese momento: comprueba antes en qué rama estás.

| Módulo | HISPT | DumaSoft | BookRiders |
|---|:-:|:-:|:-:|
| `Menu`, `Layout`, `ConfigureAdmin` | | ✓ | ✓ |
| `DisclosureMenu` (menú móvil accesible) | ✓ | | |
| `DatePicker` | ✓ | ✓ | ✓ |
| `Permissions` | ✓ | ✓ | |
| `Conversor` | ✓ | | |
| `Todo`, `ApexChartWeb`, `CopyButton`, `JsonEditor` | | ✓ | |
| `Note`, `Book`, `Editor` | | | ✓ |

## Instalación

Hace falta Node, [pnpm](https://pnpm.io) y, para los tests, Google Chrome.

```bash
pnpm install
```

Usa pnpm y no npm: las versiones están fijadas en `pnpm-lock.yaml`. Instala aquí las dependencias también antes de
compilar DumaSoft, que toma ApexCharts de esta carpeta.

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm run lint` | Revisa los tipos y el código |
| `pnpm test` | Pasa los tests en Chrome, sin abrir ventana |
| `pnpm run build` | Genera `dist/` (los proyectos no lo necesitan) |
| `pnpm audit` | Busca vulnerabilidades conocidas en las dependencias |

## Llevar un cambio a un proyecto

1. Aquí: `pnpm run lint` y `pnpm test`. Los proyectos usan TypeScript 4.9, más antiguo que el de aquí: compílalos
   también, porque puede fallar en ellos algo que aquí pasa.
2. En el proyecto: `./generate_assets.sh`, que compila el CSS y el JS en `recursos/dist`.
3. En el proyecto: `make generate_assets`, que pone en las plantillas los nombres nuevos de los ficheros.
4. Sube a git `recursos/dist` y las plantillas, también los ficheros nuevos.

DumaSoft genera además `apexcharts.<hash>.min.js`. Lo pide `app.<hash>.min.js` cuando la página tiene la gráfica, así
que no va en las plantillas, pero tiene que estar en la misma carpeta.

## Seguridad

- Las peticiones se hacen con `send_request`, que añade el token CSRF y no deja salir de este sitio. Las descargas se
  comprueban con `is_same_origin`.
- DumaSoft tiene una CSP que solo ejecuta scripts en ficheros propios: el JavaScript va aquí, no dentro de las
  plantillas.
- Los datos se escriben con `textContent`. `innerHTML` es solo para plantillas propias.
- La excepción es la lista de notas, que llega como HTML del servidor: BookRiders lo limpia antes con `nh3`.

## Notas

Muy interesante esto:

```typescript
export const MESSAGE_TYPES = Object.freeze({
    ERROR: Symbol()
})
```
