Cypress.Commands.add('login', (username = 'newuser1', password = 'password123') => {
  // cy.session cache token ไว้ ไม่ login ซ้ำทุก test
  cy.session([username, password], () => {
    cy.request('POST', 'http://localhost:8080/auth/token', {
      username,
      password,
    }).then(({ body }) => {
      const payload = body.data.accessToken.split('.')[1]
      const decoded = JSON.parse(atob(payload))
      const authState = JSON.stringify({
        state: {
          accessToken:  body.data.accessToken,
          refreshToken: body.data.refreshToken,
          user: {
            username: decoded.preferred_username || '',
            name:     decoded.name               || '',
            role:     decoded.role               || 'user',
          },
        },
        version: 0,
      })

      cy.visit('/', {
        onBeforeLoad(win) {
          win.localStorage.setItem('auth-store', authState)
          win.localStorage.setItem('lang', 'en')
        },
      })
    })
  })

  // visit หลัง session restore
  cy.visit('/', {
    onBeforeLoad(win) {
      win.localStorage.setItem('lang', 'en')
    },
  })
})

// ─── Custom Command: loginViaUI ────────────────────────────
Cypress.Commands.add('loginViaUI', (username = 'newuser1', password = 'password123') => {
  cy.visit('/')
  cy.get('input[type="text"]').first().type(username)
  cy.get('input[type="password"]').type(password)
  cy.get('button[type="submit"]').click()
  cy.get('.sidebar').should('exist')
})

// ❌ ลบส่วนนี้ออก — อยู่นอก function ใช้งานไม่ได้