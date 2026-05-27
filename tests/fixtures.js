const { test: base } = require('@playwright/test')

// extend base test ให้ inject sessionStorage ก่อนทุก page.goto
const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript((authState) => {
      sessionStorage.setItem('auth-store', authState)
      localStorage.setItem('lang', 'en')
    }, process.env.AUTH_STATE)

    await use(page)
  },
})

module.exports = { test }