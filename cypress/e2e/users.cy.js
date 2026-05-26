describe('Users — admin only', () => {

  it('admin เห็นเมนู users', () => {
    cy.visit('/')
    cy.login('newuser1', 'password123')
    cy.visit('/')
    cy.get('.sidebar').contains('users').should('exist')
  })

  it('สร้าง user ใหม่', () => {
    cy.visit('/')
    cy.login('admin', 'admin123')
    cy.visit('/')

    cy.contains('users').click()
    cy.contains('add user').click()

    const ts = Date.now()
    cy.get('.modal input[type="text"]').eq(0).type(`testuser_${ts}`)
    cy.get('.modal input[type="password"]').type('password123')
    cy.get('.modal input[type="text"]').eq(1).type('Test User')
    cy.get('.modal select').select('user')
    cy.get('.modal button[type="submit"]').click()

    cy.get('.toast-success').should('exist')
  })

})
