const { test, expect } = require('@playwright/test')

// Tarea 2: Practica los distintos tipos de locators de Playwright.
// Ejecuta con --headed para ver qué encuentra cada locator.

test.describe('Locators — formas de encontrar elementos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('getByRole — el más semántico', async ({ page }) => {
    // Busca por rol ARIA — resistente a cambios de CSS y texto
    const nav = page.getByRole('navigation')
    await expect(nav).toBeVisible()

    // Un heading específico
    // await expect(page.getByRole('heading', { name: 'Artículos' })).toBeVisible()
  })

  test('getByText — busca por contenido visible', async ({ page }) => {
    // Busca cualquier elemento que contenga ese texto
    // Útil para mensajes y labels sin rol semántico
    // await expect(page.getByText('Publicado')).toBeVisible()
    expect(true).toBe(true) // placeholder — reemplaza con tu app
  })

  test('getByLabel — para inputs de formulario', async ({ page }) => {
    // Navega a la página de login si existe
    // await page.goto('/login')
    // const emailInput = page.getByLabel('Email')
    // await expect(emailInput).toBeVisible()
    expect(true).toBe(true) // placeholder
  })

  test('locator chaining — refina la búsqueda', async ({ page }) => {
    // Busca dentro de un elemento específico
    // const articleSection = page.getByRole('region', { name: 'Artículos' })
    // const firstTitle = articleSection.getByRole('heading').first()
    // await expect(firstTitle).toBeVisible()
    expect(true).toBe(true) // placeholder
  })
})
