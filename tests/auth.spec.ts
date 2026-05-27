import { test, expect } from '@playwright/test'
import { loginViaUI } from './helpers/auth'

test.describe('Authentication', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('แสดงหน้า login', async ({ page }) => {
    await expect(page.locator('input[type="text"]')).toBeVisible()
    await expect(page.locator('input[type="password"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('login สำเร็จ', async ({ page }) => {
    await page.fill('input[type="text"]', 'newuser1')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')
    await expect(page.locator('.sidebar')).toBeVisible()
  })

  test('login ล้มเหลวเมื่อ password ผิด', async ({ page }) => {
    await page.fill('input[type="text"]', 'newuser1')
    await page.fill('input[type="password"]', 'wrongpassword')
    await page.click('button[type="submit"]')
    await expect(page.locator('.ti-alert-circle')).toBeVisible()
  })

  test('สลับภาษา EN → TH', async ({ page }) => {
    await page.click('button:has-text("TH")')
    await expect(page.getByText('เข้าสู่ระบบเพื่อดำเนินการต่อ')).toBeVisible()
    await expect(page.getByText('ชื่อผู้ใช้')).toBeVisible()
  })

  test('สลับภาษา TH → EN', async ({ page }) => {
    await page.click('button:has-text("TH")')
    await page.click('button:has-text("EN")')
    await expect(page.getByText('sign in to continue')).toBeVisible()
    await expect(page.getByText('username')).toBeVisible()
  })

  test('logout สำเร็จ', async ({ page }) => {
    await loginViaUI(page)
    await page.click('text=sign out')
    await expect(page.locator('input[type="text"]')).toBeVisible()
  })

  test('mock 429 Too Many Requests', async ({ page }) => {
    await page.route('**/auth/token', route => route.fulfill({
      status: 429,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 429,
        message: 'Too many requests',
        data: {
          errorCode: 'GLB005',
          messageEN: 'Too many requests, please try again later',
          messageTH: 'ส่งคำขอบ่อยเกินไป กรุณาลองใหม่ภายหลัง',
        },
      }),
    }))

    await page.fill('input[type="text"]', 'newuser1')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')
    await expect(page.locator('.ti-alert-circle')).toBeVisible()
  })

})