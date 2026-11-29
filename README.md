# Portafolio - Version 2

Portafolio personal versión 2.

### Ejecutar proyecto

```bash
npm run dev
```

### Compilar proyecto

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Arquitectura

```text
src/
├── components/
│   ├── layout/      Estructura fija: navbar, footer, sidebar social, indicador de scroll
│   ├── sections/    Secciones de la página, una por bloque de contenido
│   └── portfolio/   Componentes del dominio de proyectos (tarjeta, imagen, modal)
├── data/            Contenido estático (proyectos, experiencia)
├── hooks/           Lógica reutilizable de React
├── lib/             Utilidades sin estado (envío de correo, indicadores)
└── types/           Tipos e interfaces compartidas
```

### Convenciones

- **Componentes**: PascalCase, un componente por archivo y el nombre del archivo coincide con el componente (`ProjectCard.tsx`).
- **Tipos**: viven en `src/types` y usan PascalCase (`Project`, `Experience`).
- **Hooks**: prefijo `use` y viven en `src/hooks` (`useTheme`, `useMediaQuery`, `useStickyScrollProgress`).
- **Datos**: en `src/data`, sin lógica de UI ni acceso al DOM.
- **Utilidades**: en `src/lib`, funciones puras o sin estado de React.
- **Componentes de sección**: reciben `isDarkMode` y no conocen detalles de otras secciones.
- **Efectos de scroll**: la lógica compartida de secciones sticky está centralizada en `useStickyScrollProgress`, que pausa el `requestAnimationFrame` cuando la sección no está visible.
