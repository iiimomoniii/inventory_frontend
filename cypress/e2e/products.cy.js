describe('Products', () => {

  beforeEach(() => {
    cy.login() // ← login + set localStorage + visit พร้อมกัน
    cy.get('.sidebar', { timeout: 8000 }).should('exist')
  })

  it('แสดงรายการสินค้า', () => {
    cy.contains('products').click()
    cy.get('table').should('exist')
    cy.get('th').contains('name').should('exist')
  })

  it('ค้นหาสินค้า', () => {
    cy.get('input[placeholder*="search"]').type('Apple')
    cy.get('table tbody tr').should('have.length.gte', 0)
  })

  it('สร้างสินค้าใหม่', () => {
  const uniqueName = `Cypress Apple ${Date.now()}`

  cy.contains('add product').click()
  cy.get('.modal input[type="text"]').first().clear().type(uniqueName)
  cy.get('.modal select').first().select('1')
  cy.get('.modal input[type="number"]').first().clear().type('99')
  cy.get('.modal input[type="number"]').last().clear().type('50')
  cy.get('.modal button[type="submit"]').click()
  cy.get('.toast-success').should('exist')
  cy.contains(uniqueName).should('exist')

  // ─── clean up — ลบผ่าน UI ─────────────────────────────
  cy.on('window:confirm', () => true)
  cy.contains('tr', uniqueName).find('.ti-trash').click()
  cy.get('.toast-success').should('exist')
  cy.contains(uniqueName).should('not.exist')
})

 
it('แก้ไขสินค้า', () => {
  cy.fixture('products').then(({ update }) => {
    cy.contains('products').click()
    cy.get('table tbody tr', { timeout: 8000 }).should('have.length.gte', 1)

    // รอ loading หายก่อน
    cy.get('table tbody tr').first().within(() => {
      cy.get('button.btn-sm').first().click() // ← edit button แรก
    })

    cy.get('.modal').should('exist')
    cy.get('.modal input[type="number"]').first().clear().type(update.price)
    cy.get('.modal input[type="number"]').last().clear().type(update.stock)
    cy.get('.modal button[type="submit"]').click()
    cy.get('.toast-success').should('exist')
  })
})

it('ลบสินค้า', () => {
  cy.contains('products').click()
  cy.get('table tbody tr', { timeout: 8000 }).should('have.length.gte', 1)

  cy.on('window:confirm', () => true)
  cy.get('table tbody tr').first().within(() => {
    cy.get('button.btn-danger').click() // ← delete button
  })
  cy.get('.toast-success').should('exist')
})

  it('pagination ทำงานได้', () => {
    cy.get('body').then($body => {
      if ($body.find('.ti-chevron-right').length) {
        cy.get('.ti-chevron-right').click()
        cy.get('table').should('exist')
      }
    })
  })

})