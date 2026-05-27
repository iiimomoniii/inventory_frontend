const { test }   = require('./fixtures')
const { expect } = require('@playwright/test')

test.describe('Categories', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('.sidebar')
  })

  test('แสดงรายการหมวดหมู่', async ({ page }) => {
    await page.click('text=categories')
    await expect(page.locator('table')).toBeVisible()
    await expect(page.locator('table tbody tr')).toHaveCount(4)
  })

  test('เห็น Fruit, Vegetable, Dairy, Meat', async ({ page }) => {
    await page.click('text=categories')
    await expect(page.getByText('Fruit')).toBeVisible()
    await expect(page.getByText('Vegetable')).toBeVisible()
    await expect(page.getByText('Dairy')).toBeVisible()
    await expect(page.getByText('Meat')).toBeVisible()
  })

})