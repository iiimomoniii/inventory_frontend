describe('Categories', () => {

  beforeEach(() => {
    cy.login()
  })

it('debug localStorage', () => {
  cy.window().then(win => {
    const auth = win.localStorage.getItem('auth-store')
    const lang = win.localStorage.getItem('lang')
    cy.log('auth-store:', auth)
    cy.log('lang:', lang)
  })
})

  it('แสดงรายการหมวดหมู่', () => {
    cy.get('.sidebar', { timeout: 8000 }).should('exist')
    cy.contains('categories').click()
    cy.get('table').should('exist')
  })

})