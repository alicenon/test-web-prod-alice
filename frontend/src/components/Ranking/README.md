# Resumen de la feature `Ranking`

Breve y fácil: esta carpeta contiene todo lo necesario para la funcionalidad de *Ranking* (lista de máquinas, podio y envío de flags).

## ¿Qué cambié?
- Extraje la lógica en *hooks* para separar responsabilidades.
- Dividí la UI en componentes pequeños y reutilizables.
- Sanitizé los mensajes de error para no filtrar detalles sensibles.
- Añadí logs y manejo robusto de fetch (AbortController).

## Estructura (local)
- `Ranking.jsx` — componente principal: orquesta hooks y subcomponentes.
- `hooks/` — lógica reutilizable:
  - `useFetchMachines.js` — obtención de máquinas + loading/error.
  - `useModal.js` — abrir/ cerrar modal y estado `activeModal`.
  - `useSubmitFlag.js` — formulario, validación y envío de flags.
- `components/` — UI pequeña y enfocada:
  - `RankingPodium.jsx` — muestra el ranking y botón para ocupar puesto.
  - `FlagModal.jsx` — modal con formulario para enviar flag.
  - `MachineCard.jsx` — tarjeta que agrupa la información de la máquina.

## Cómo probar localmente
1. Levantar backend (FastAPI) en `http://localhost:8000`.
2. En frontend: `npm run dev`.
3. Abrir `http://localhost:5173`, abrir una máquina y usar el modal para enviar una flag.

Logs útiles que añadí:
- `submit-button clicked` — cuando pulsas el botón de ocupar puesto.
- `activeModal changed:` — cuando se abre/cierra el modal.
- `console.error("[Ranking] Flag submit error:", ...)` — errores del envío (solo en consola).

## Buenas prácticas / próximas mejoras
- Añadir tests unitarios para `useSubmitFlag` y `RankingPodium`.
- Mover hooks a `src/hooks/` si se van a reutilizar entre features.
- Hacer componentes más accesibles (focus trap en modal, mejores labels).

Si quieres, puedo preparar el texto del PR y los comandos para ejecutar los tests.

## Glosario (muy breve)
- **Hook:** función de React que encapsula lógica reutilizable (`useState`, `useEffect`).
- **Componente:** unidad UI que recibe `props` y renderiza HTML/JSX.
- **Prop:** dato que se pasa a un componente para personalizarlo.
- **State:** estado interno de un componente que provoca re-render cuando cambia.
- **Effect:** código que corre tras render (ej. fetch, suscripciones) — `useEffect`.
- **AbortController:** API para cancelar fetchs en curso (evita memory leaks).
- **CORS:** mecanismo de seguridad del navegador que controla orígenes permitidos.
- **Preflight (OPTIONS):** comprobación que el navegador hace antes de ciertos requests.
- **Feature-Based Architecture:** organizar código por funcionalidades en carpetas.
