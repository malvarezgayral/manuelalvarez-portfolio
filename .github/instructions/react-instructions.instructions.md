---
applyTo: '**'
---
Provide project context and coding guidelines that AI should follow when generating code, answering questions, or reviewing changes.

---
description: Reglas para proyectos en VS Code con GitHub Copilot
globs: *.tsx,*.ts,*.js,*.json
alwaysApply: false
---
- Priorizar arquitectura limpia: separar responsabilidades en `components`, `services`, `hooks`, y `utils`.
- Usar componentes reutilizables: abstraer lógica y diseño repetido en componentes modulares.
- Aplicar TailwindCSS: aprovechar utilidades de Tailwind para estilos consistentes, responsivos y accesibles.
- Seguir convenciones de Next.js App Router: crear páginas en `app/` y usar `route.ts` para APIs.
- Usar **Server Components por defecto** en Next.js. Client Components solo cuando sean necesarios para interactividad.
- Escribir todo en TypeScript: garantizar tipado estático y definir interfaces para props y datos.
- Implementar funciones asíncronas con `async/await` y manejo de errores con `try/catch`.
- Definir componentes como funciones: usar `const Componente = () => {}` y hooks para manejo de estado.
- Exportar componentes de forma nombrada (`export const Componente`) salvo en páginas, donde debe usarse `default export`.
- Escribir comentarios claros y concisos para explicar lógica compleja o decisiones arquitectónicas.
- Mantener un estilo consistente: usar nombres de archivos en *camelCase* para utilidades y *PascalCase* para componentes.
- Usar el componente `Image` de Next.js para optimización de imágenes.
- Seguir buenas prácticas de accesibilidad: usar HTML semántico y atributos ARIA cuando sea necesario.
- Utilizar `loading.tsx` y `error.tsx` para manejar estados de carga y errores en rutas del App Router.
- Optimizar SEO con la API `metadata` de Next.js (`title`, `description`, `openGraph`).
- Implementar estrategias de fetching con `fetch` y `revalidate` en Server Components.
- Evitar duplicación de código: crear hooks personalizados (`useFetch`, `useAuth`) para lógica compartida.
- Evitar `any` en TypeScript: usar tipados estrictos (`unknown`, `Record`, interfaces).
- Seguir principio KISS (Keep It Simple, Stupid): evitar sobreingeniería en componentes o servicios.
- Implementar testing básico: usar Jest/Testing Library para asegurar calidad en componentes clave.
- Respetar patrones de estado global ligero: preferir Context API o Zustand antes que Redux para casos simples.
- Para props, definir interfaces:
  ```tsx
  interface CardProps {
    title: string
    description?: string
  }
  export const Card = ({ title, description }: CardProps) => {
    return <div>{title}</div>
  }
- Para tipado explicito de componentes:
  ```tsx
const Button: React.FC<{ label: string }> = ({ label }) => {
  return <button>{label}</button>
}
-Usar importaciones absolutas (configurar tsconfig.json con baseUrl: "src") para evitar rutas relativas largas.
