# Roadmap — jmpahino.dev

Portfolio bilingüe (`en` / `es`) de **José María Pahino Leibu** (`jmpahino.dev`) con temática **Día / Noche**.
Objetivos:
1. Aparecer primero al buscar el nombre propio (`José María Pahino`, `José María Pahino Leibu`, `jmpahino`, `chemokita13`).
2. Captar prácticas de ingeniería de software (**Summer 2027**: Europa, remoto o Valladolid) y oportunidades freelance.
3. Posicionar bien en buscadores clásicos y de IA (SEO + GEO/AEO) sin sacrificar fluidez en móvil.

> **Regla de ejecución:** Completar UN hito por sesión. Al terminar cada hito, ejecutar `lint`, typecheck y `build`, comprobar escritorio (`1440px`) y móvil (`390px`) con Playwright CLI, marcar los checks completados, actualizar "Notas / Estado" y detenerse hasta recibir confirmación.

---

## Decisiones cerradas (v1)
- **Correo público:** `hola@jmpahino.dev` (reenvío a Gmail vía Cloudflare Email Routing; cero teléfono, dirección, fecha de nacimiento o `jmpahino13@gmail.com` en código, UI, JSON-LD, `/llms.txt` o PDF público).
- **Idiomas:** bilingüe `en` / `es` con rutas indexables `/en` y `/es` (`x-default` en `/en`), `hreflang` recíproco, cookie al cambiar manualmente y selector visible que conserva ruta y ancla.
- **Tema Día / Noche:** default según `prefers-color-scheme`, switch visible en header y persistencia sin *flash* inicial (FOUC).
  - Día: bg `#F7F6F2`, text `#141413`, surface `#EFECE6`, border `#DEDAD2`, accent `#0F4C81`.
  - Noche: bg `#0E0F11`, text `#ECEAE4`, surface `#16181C`, border `#262930`, accent `#60A5FA`.
  - Tipografías (`next/font`): `Space Grotesk` (titulares), `Inter` (cuerpo), `JetBrains Mono` (etiquetas, fechas y métricas).
- **Experiencia privada (casos de estudio anonimizados, sin abrir código):**
  - **Diveinside SL** (ene. 2023 – oct. 2026): 100+ docentes, 4 países, 1.900+ evaluaciones.
  - **Academia Oposiciones** (mar. 2024 – presente): 60+ alumnos, 6.000+ preguntas, R2 + fallback CORS.
- **Proyectos v1:**
  - **Open Source (protagonistas):** `beReal-api` (84★) + `BeRealGate` (18★) presentados como una sola historia (API + cliente, 100+ estrellas).
  - **Personales:** `tetris` (demo `tetris.jmpahino.dev`), `revolut-tracker` (renombrar en GitHub desde `revoluttraquer`), **Minecraft (React + Three.js)** y **CNN dígitos (TensorFlow + canvas)**.
  - **Excluidos en v1:** `victory-launcher` fuera del escaparate principal; `Nómada` y `Bámbola` fuera hasta cerrar venta.
- **Prácticas objetivo:** Summer 2027 (Europa / remoto / Valladolid).
- **Archivos en `public/`:** foto de perfil y CV PDF limpio (`avatar.jpg` y `cv.pdf` si se renombran). Capturas en `public/images/projects/` (usar placeholders editoriales con aspect-ratio fijo hasta el Hito 3 si faltan).
- **Hosting y DNS:** Vercel + DNS/Email Routing/Turnstile en Cloudflare.

---

## Hito 0 — Base, reglas, sistema de diseño (Día/Noche) y Playwright CLI
- [ ] Inspeccionar `package.json`, `AGENTS.md`, `src/`, `public/` y skills disponibles.
- [ ] Mantener intactos los bloques autogenerados de Next.js en `AGENTS.md` y añadir debajo las reglas del proyecto.
- [ ] Crear `.env.example` (sin secretos reales).
- [ ] Definir tokens de diseño para **Día y Noche**, fuentes (`Space Grotesk`, `Inter`, `JetBrains Mono`), foco accesible y utilidades base (`cn`, constantes de perfil).
- [ ] Dejar lista la base de verificación visual con Playwright CLI (`1440px` y `390px`).
- **Criterio de cierre:** `lint`, typecheck y `build` limpios; `AGENTS.md` y tokens Día/Noche aprobados.

## Hito 1 — Internacionalización (`en` / `es`), switch Día/Noche y esqueleto
- [x] Configurar rutas indexables `/en` y `/es` con `hreflang` recíproco y `<html lang="en|es">` dinámico.
- [x] Detección inicial de idioma con override manual en cookie (sin bloquear indexación).
- [x] Switch visible **Día / Noche** sin *flash* inicial + selector de idioma (`EN | ES`) que conserve ruta y ancla.
- [x] Header/navbar responsive, menú móvil y footer con enlaces verificados (`hola@jmpahino.dev`, GitHub, LinkedIn).
- **Criterio de cierre:** cambio de idioma y tema sin FOUC ni desbordamientos en `1440px` y `390px`.

## Hito 2 — Hero, Sobre mí, Experiencia (casos de estudio) y Trayectoria
- [x] Hero con titular, estado temporal (Summer 2027), foto optimizada (`next/image`) y CTAs.
- [x] Sobre mí conciso alineado con las cifras reales del CV.
- [x] Casos de estudio privados: **Diveinside SL** (capturas editoriales del dashboard y biblioteca de recursos) y **Academia Oposiciones** (solo diagrama SVG limpio/interactivo de subida directa a Cloudflare R2 + fallback CORS).
- [x] Educación (UVa, sept. 2023 – jun. 2028; delegado 2 cursos), premios (Cloudflight bronce regional, Ada Byron, ganador Gymkhana UVa + mentor, BEST Skopje 2025) y stack técnico agrupado.
- **Criterio de cierre:** jerarquía editorial clara, cifras coherentes y verificación visual con Playwright CLI.

## Hito 3 — Proyectos + Animaciones desktop (fluidez en móvil)
- [x] Orden editorial: Open Source (`beReal-api` + `BeRealGate`) → Personales (`tetris`, `revolut-tracker`, Minecraft React+Three.js, CNN dígitos TensorFlow).
- [x] Tarjetas con capturas `next/image` (aspect ratio fijo, `sizes`, cero CLS) o placeholders editoriales limpios si falta alguna imagen.
- [x] Hover avanzado solo en `@media (hover: hover) and (pointer: fine)`, propiedades GPU (`transform`, `opacity`, `clip-path`), respeto a `prefers-reduced-motion`, Server Components por defecto.
- **Criterio de cierre:** animaciones finas en escritorio y cero *jank* ni *hover pegado* en móvil.

## Hito 4 — Formulario de contacto (`Resend` + `Turnstile`) y CV
- [x] Descarga secundaria de CV desde `public/cv.pdf`.
- [x] Formulario accesible (`Nombre`, `Email`, `Mensaje`, motivo opcional, honeypot, `zod`, rate limit básico).
- [x] Cloudflare Turnstile en cliente (con reset tras envío/error) y verificación obligatoria en servidor.
- [x] Resend: notificación a `hola@jmpahino.dev` (`replyTo`, HTML escapado) + confirmación breve al remitente en `es` o `en` sin reflejar texto ni enlaces arbitrarios.
- **Criterio de cierre:** flujo probado en local con test keys y manejo limpio de errores.

## Hito 5 — SEO técnico + GEO/AEO para IAs
- [x] `metadata` / `generateMetadata` por idioma (`canonical`, `alternates.languages` con `x-default`, Open Graph, Twitter).
- [x] `opengraph-image.tsx`, `sitemap.ts`, `robots.ts` (permitiendo buscadores y bots de búsqueda IA vigentes) y `/llms.txt` en Markdown limpio.
- [x] JSON-LD (`@graph`) en SSR (`Person`, `ProfilePage`, `WebSite`, proyectos clave, `ProfessionalService` discreto en Valladolid, `sameAs`).
- [x] **Criterio de cierre:** contenido clave presente en SSR, sin datos sensibles en metadatos ni `/llms.txt`.

## Hito 6 — Auditoría de rendimiento, accesibilidad y QA
- [x] Revisar LCP, CLS, INP, contraste, navegación con teclado, `aria-label`, `alt` y ausencia de teléfono/correo personal/secretos.
- [x] Verificación con Playwright/Chromium en `1440px`, `1280px` y `390px` en `/en` y `/es` (Día y Noche).
- [x] `lint`, typecheck y `build` sin errores críticos.
- **Criterio de cierre:** listo para producción.

## Hito 7 — Despliegue y posicionamiento real
- [ ] Desplegar en Vercel con variables de entorno reales (Resend + Turnstile).
- [ ] Verificar DNS en Cloudflare (Email Routing + SPF/DKIM/DMARC + reglas de bots/AI Crawl Control sin bloquear indexación) y subdominio `tetris.jmpahino.dev`.
- [ ] Probar envío real en producción (notificación + `replyTo` + confirmación).
- [ ] Alta en Google Search Console y Bing Webmaster Tools, envío de `/sitemap.xml` y enlaces cruzados en GitHub, LinkedIn y CV.
- **Criterio de cierre:** en producción y monitorizado.

---

## Notas / Estado
- Último hito completado: *Hito 6*
- Hito 3 verificado: `pnpm lint`, `pnpm exec tsc --noEmit` (tras `pnpm exec next typegen`) y `pnpm build` limpios. `/en` y `/es` comprobados con Playwright/Chromium en `1440×900`, `390×844` y `360×760` para el diagrama, en Día y Noche: cero errores de consola, respuestas 4xx/5xx u overflow horizontal; los textos del SVG caben en su `viewBox` y los cuatro placeholders mantienen proporción 16:9.
- Open Source presenta `beReal-api` + `BeRealGate` como una historia archivada, con enlaces solo a GitHub y sin las demos retiradas. Las URLs de proyectos están centralizadas; el repositorio de Revolut sigue llamándose `revoluttraquer`. Durante esta comprobación, `tetris.jmpahino.dev` no resolvió desde el entorno, por lo que se muestra un aviso de demo pendiente sin enlace roto.
- Las revelaciones de scroll son CSS progresivas y las interacciones hover están limitadas a dispositivos con puntero fino; `prefers-reduced-motion` desactiva animaciones, transiciones y elevación.
- Hito 4 verificado: `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` limpios. `/en` y `/es` comprobados con Playwright/Chromium en `1440×900` y `390×844`, en Día y Noche: formulario visible, errores de validación localizados, enlaces de correo/CV presentes y cero overflow horizontal. El endpoint devolvió errores Zod `400` y rate limit `429` tras cinco solicitudes; el token de Turnstile de prueba pasó la verificación server-side y la interfaz presentó el error esperado al faltar la configuración de Resend. `/cv.pdf` respondió `200`.
- El envío real por Resend no se ejecutó: este entorno no tiene `RESEND_API_KEY` ni remitente verificado configurados. Antes de probar entrega real, completar `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (dominio verificado), `CONTACT_TO_EMAIL` y las claves de producción Turnstile; el rate limit actual es en memoria por proceso.
- Hito 5 verificado: `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` limpios. `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/en`, `/es` y las imágenes OG respondieron `200`; sitemap/XML, tags SSR (`canonical`, `hreflang`, OG, Twitter), JSON-LD y PNG OG de `1200×630` comprobados. `/en` y `/es` comprobados con Playwright en `1440×900` y `390×844`, sin overflow horizontal; no se encontró el correo privado en el HTML ni en `/llms.txt`.
- Multimedia del caso Diveinside actualizada: capturas PNG de origen `1440×900` sin chrome del navegador; biblioteca de recursos como segunda vista. `/en` y `/es` comprobados en Día/Noche a `1440×900` y `390×844`: grid en escritorio, carrusel `86%` con snap en móvil, lightbox funcional y sin overflow horizontal ni enlaces a la demo. Academia conserva únicamente el SVG de R2.
- Hito 6 verificado en esta Pasada 1: pulido del header (iconos de tema, scrollspy y ancla al cambiar idioma), marquee SVG, columnas sticky, interacciones desktop limitadas a `matchMedia`/`requestAnimationFrame`, iconos sociales, paleta de comandos y saludo localizado en consola. `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` limpios.
- El CLI de Playwright no está instalado en las dependencias del repo; la matriz se ejecutó con el runner Playwright/Chromium compartido, sin añadir tooling.
- QA local con Chromium en producción: `/en` y `/es`, Día/Noche, `1440×900`, `1280×900` y `390×844`, sin overflow horizontal ni errores `console.error`/`pageerror`; scrollspy, conservación de `#hash`, modo móvil sin variables de ratón, sticky desktop, paleta y `prefers-reduced-motion` comprobados. LCP observado: 140 ms (`en`) y 112 ms (`es`), CLS 0; interacción `PerformanceEventTiming` máxima observada: 32 ms (muestra local, no INP de campo). Contraste mínimo medido: 6.79:1 en Día y 7.54:1 en Noche. Sin nombres accesibles o `alt` vacíos ni coincidencias del correo personal o `tel:` en el código público. `/cv.pdf` respondió `200`.
- Consola: un único saludo intencionado por carga. Persisten avisos de terceros de Cloudflare Turnstile (`postMessage` por origen local) y de precarga de fuentes; no son errores de consola.
- Pasada 2 del Hito 6 verificada: confirmación bilingüe personalizada con nombre y motivo opcional (sin texto del mensaje), enlaces sociales/web y pie solicitado; `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` limpios. Playwright en `/en` y `/es`, Día/Noche, `1440×900` y `390×844`: la foto conserva proporción cuadrada y queda bajo el header fijo (en móvil termina antes del borde inferior), marquee con máscara de desvanecido y sin overflow horizontal.
- Pulido final del Hito 6 verificado: métricas y disponibilidad con énfasis localizado; pulso y scroll reveal `IntersectionObserver` de una sola pasada, respetando `prefers-reduced-motion`; secuencia R2 de cuatro carriles con fallback CORS y lightbox. `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` limpios. Playwright/Chromium en `/en` y `/es`, Día/Noche, `1440×900` y `390×844`: sin overflow de página ni errores `console.error`/`pageerror`; lightbox, persistencia del reveal al volver a desplazarse y movimiento reducido comprobados. El texto de cabecera del correo de confirmación ya usaba `#ffffff`.
- Cierre final solicitado del Hito 6 verificado: el reveal aplica atributos solo después de hidratar cada sección/caso, sin avisos de hidratación; el diagrama R2 escala a su `viewBox` completo sin scroll horizontal. Barra editorial en el borde izquierdo desde `1280px`; notas editoriales visibles desde `1400px` con al menos `20px` de margen derecho; ambos elementos ocultos en tablet y móvil. `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` limpios; Playwright sobre producción en `/en`: `1280×800` y `1366×800` (notas ocultas), `1440×900` (notas con margen derecho seguro), `1024×800` y `390×844` (ambos ocultos), sin overflow horizontal. La comprobación anterior en `/en` y `/es`, `1440×900` y `390×844`, confirmó cero errores de consola, overflow de página o diagrama, cuatro carriles presentes y lightbox móvil operativo; `prefers-reduced-motion` comprobado. Hito 7 sigue sin iniciar.
- Siguiente hito: *Hito 7 (sin iniciar; sesión detenida tras cerrar el Hito 6).*