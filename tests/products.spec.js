const { test }   = require('./fixtures')
const { expect } = require('@playwright/test')

test.describe('Products', () => {

  let testProductName = ''

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('.sidebar')
  })

  test('แสดงรายการสินค้า', async ({ page }) => {
    await page.click('text=products')
    await expect(page.locator('table')).toBeVisible()
    await expect(page.locator('th:has-text("name")')).toBeVisible()
  })

  test('ค้นหาสินค้า', async ({ page }) => {
    await page.fill('input[placeholder*="search"]', 'Apple')
    await page.waitForTimeout(500)
    await expect(page.locator('table')).toBeVisible()
  })

  test('สร้างสินค้าใหม่', async ({ page }) => {
    testProductName = `Playwright Apple ${Date.now()}`

    await page.click('text=add product')
    await page.fill('.modal input[type="text"]', testProductName)
    await page.selectOption('.modal select', '1')
    await page.locator('.modal input[type="number"]').nth(0).fill('99')
    await page.locator('.modal input[type="number"]').nth(1).fill('50')
    await page.click('.modal button[type="submit"]')

    await expect(page.locator('.toast-success')).toBeVisible()
    await expect(page.getByText(testProductName)).toBeVisible()
  })

  test('แก้ไขสินค้า', async ({ page }) => {
    await page.click('text=products')
    await page.locator(`tr:has-text("${testProductName}")`).waitFor()

    await page.locator(`tr:has-text("${testProductName}")`)
      .locator('button.btn-sm').first().click()

    await expect(page.locator('.modal')).toBeVisible()
    await page.locator('.modal input[type="number"]').nth(0).fill('299')
    await page.locator('.modal input[type="number"]').nth(1).fill('100')
    await page.click('.modal button[type="submit"]')
    await expect(page.locator('.toast-success')).toBeVisible()
  })

  test('ลบสินค้า', async ({ page }) => {
    await page.click('text=products')
    await page.locator(`tr:has-text("${testProductName}")`).waitFor()

    page.on('dialog', dialog => dialog.accept())
    await page.locator(`tr:has-text("${testProductName}")`)
      .locator('button.btn-danger').click()

    await expect(page.locator('.toast-success')).toBeVisible()
    await expect(page.getByText(testProductName)).not.toBeVisible()
  })

  test('pagination ทำงานได้', async ({ page }) => {
    await page.click('text=products')
    const chevron = page.locator('.ti-chevron-right')
    if (await chevron.isVisible()) {
      await chevron.click()
      await expect(page.locator('table')).toBeVisible()
    }
  })

})