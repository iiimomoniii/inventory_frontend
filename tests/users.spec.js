const { test }   = require('./fixtures')
const { expect } = require('@playwright/test')

test.describe('Users — admin only', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('.sidebar')
  })

  test('admin เห็นเมนู users', async ({ page }) => {
    await expect(page.locator('.sidebar').getByText('users')).toBeVisible()
  })

  test('สร้าง user ใหม่', async ({ page }) => {
    await page.click('text=users')
    await page.click('text=add user')

    const ts = Date.now()
    await page.locator('.modal input[type="text"]').nth(0).fill(`testuser_${ts}`)
    await page.locator('.modal input[type="password"]').fill('password123')
    await page.locator('.modal input[type="text"]').nth(1).fill('Test User')
    await page.selectOption('.modal select', 'user')
    await page.click('.modal button[type="submit"]')

    await expect(page.locator('.toast-success')).toBeVisible()
  })

})