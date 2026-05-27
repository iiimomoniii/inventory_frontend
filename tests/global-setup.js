const { chromium } = require('@playwright/test')

const API = 'http://localhost:8080'

async function globalSetup() {
  const browser = await chromium.launch()
  const page    = await browser.newPage()

  const res = await page.request.post(`${API}/auth/token`, {
    data: { username: 'newuser1', password: 'password123' },
  })
  const body = await res.json()

  if (!body.data?.accessToken) {
    throw new Error(`Global setup login failed: ${JSON.stringify(body)}`)
  }

  const token   = body.data.accessToken
  const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())

  // save token ใน process.env — ทุก test ดึงไปใช้ได้
  process.env.AUTH_STATE = JSON.stringify({
    state: {
      accessToken:  token,
      refreshToken: body.data.refreshToken,
      user: {
        username: payload.preferred_username || '',
        name:     payload.name               || '',
        role:     payload.role               || 'user',
      },
    },
    version: 0,
  })

  await browser.close()
}

module.exports = globalSetup