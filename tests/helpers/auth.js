async function loginViaUI(page, username = 'newuser1', password = 'password123') {
  await page.goto('/')
  await page.fill('input[type="text"]', username)
  await page.fill('input[type="password"]', password)
  await page.click('button[type="submit"]')
  await page.waitForSelector('.sidebar')
}

module.exports = { loginViaUI }