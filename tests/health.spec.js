const { test, expect } = require('@playwright/test')

// IMPORTANTE: estos tests necesitan que el servidor esté corriendo.
// Arranca la app del ejercicio 16 del curso de TypeScript (o cualquier app React)
// con: npm run dev
// y luego ejecuta: npm test

test.describe('Página de inicio', () => {
  test('carga y muestra el título', async ({ page }) => {
    await page.goto('/')
    // Verifica el título de la pestaña del navegador
    await expect(page).toHaveTitle(/Blog|Artículos/)
  })

  test('tiene un heading principal visible', async ({ page }) => {
    await page.goto('/')
    // getByRole es la forma más semántica de buscar elementos
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('la página responde en menos de 3 segundos', async ({ page }) => {
    const start = Date.now()
    await page.goto('/')
    const elapsed = Date.now() - start
    expect(elapsed).toBeLessThan(3000)
  })
})

test.describe('Navegación básica', () => {
  test('tiene un enlace a la sección de artículos', async ({ page }) => {
    await page.goto('/')
    // TODO: busca el link por su texto y verifica que está visible
  })

  test('el link de artículos lleva a la página correcta', async ({ page }) => {
    await page.goto('/')
    // TODO: haz click en el link y verifica la URL resultante
  })
})
