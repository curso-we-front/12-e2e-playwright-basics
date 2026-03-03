# 12 — E2E con Playwright: Fundamentos

## Objetivo

Escribir los primeros tests end-to-end con Playwright: abrir el navegador, interactuar con la app real y verificar que todo funciona de principio a fin.

## ¿Qué es un test E2E?

Un test E2E (end-to-end) prueba la aplicación completa como lo haría un usuario real: abre el navegador, navega a una URL, hace clicks, escribe en formularios y verifica lo que ve en pantalla. No hay mocks — todo es real.

```
Test → Playwright → Chromium real → Frontend real → Backend real → BD real
```

## Por qué pocos E2E

Son lentos (segundos cada uno), frágiles ante cambios de UI y difíciles de depurar. Úsalos para los **flujos críticos** de la app, no para cada función.

Buena candidatura para E2E:
- Login completo
- Crear un artículo y verificar que aparece en el listado
- Flujo de compra
- Alta de usuario

## Setup

```bash
npm install
npx playwright install chromium  # descarga el navegador
npm test
```

Para ver los tests en acción:
```bash
npx playwright test --headed    # abre el navegador visible
npx playwright test --ui        # interfaz visual de Playwright
```

## Tareas

### Tarea 1 — Primer test (`tests/health.spec.js`)
```js
const { test, expect } = require('@playwright/test')

test('la página de inicio carga correctamente', async ({ page }) => {
  await page.goto('http://localhost:5173')
  await expect(page).toHaveTitle(/Blog/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
```

### Tarea 2 — Locators (`tests/locators.spec.js`)
Practica los diferentes tipos de locators de Playwright:
```js
// Por rol (recomendado)
page.getByRole('button', { name: 'Guardar' })
page.getByRole('heading', { name: 'Artículos' })

// Por texto
page.getByText('Iniciar sesión')

// Por label (formularios)
page.getByLabel('Email')

// Por placeholder
page.getByPlaceholder('Busca artículos...')

// Por test-id (último recurso)
page.getByTestId('article-card')
```

### Tarea 3 — Navegación y assertions (`tests/navigation.spec.js`)
```js
test('navegar entre páginas', async ({ page }) => {
  await page.goto('http://localhost:5173')

  // Click en un link
  await page.getByRole('link', { name: 'Artículos' }).click()

  // Verifica la nueva URL
  await expect(page).toHaveURL(/\/articles/)

  // Verifica que el contenido cambió
  await expect(page.getByRole('heading', { name: 'Artículos' })).toBeVisible()
})
```

### Tarea 4 — Screenshots y videos
```js
// Screenshot manual en un punto del test
await page.screenshot({ path: 'tests/screenshots/articles-page.png' })

// Playwright puede grabar video de los tests que fallan — ver playwright.config.js
```

## Estructura esperada

```
12-e2e-playwright-basics/
├── tests/
│   ├── health.spec.js
│   ├── locators.spec.js
│   └── navigation.spec.js
├── playwright.config.js
└── package.json
```

## Criterios de evaluación

- [ ] Los tests usan locators por rol o por label — no por selector CSS
- [ ] Las assertions usan `expect()` de Playwright (no Jest)
- [ ] Los tests funcionan en modo `--headed` (se pueden ver)
- [ ] El `playwright.config.js` tiene configurado el `baseURL`
