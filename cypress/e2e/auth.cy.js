describe('Authentication', () => {

  beforeEach(() => {
    // set lang เป็น EN ก่อนทุก test
    localStorage.setItem('lang', 'en')
    cy.visit('/')
  })

  it('แสดงหน้า login', () => {
    cy.get('input[type="text"]').should('exist')
    cy.get('input[type="password"]').should('exist')
    cy.get('button[type="submit"]').should('exist')
  })

it('login สำเร็จ', () => {
  cy.intercept('POST', '**/auth/token').as('loginRequest')

  cy.get('input[type="text"]').type('newuser1')
  cy.get('input[type="password"]').type('password123')
  cy.get('button[type="submit"]').click()

  // รอ API response ก่อน
  cy.wait('@loginRequest').then(({ response }) => {
    expect(response.statusCode).to.eq(200)
  })

  cy.get('.sidebar', { timeout: 8000 }).should('exist')
})

it('429 Too Many Requests — แสดง error message', () => {
  // mock 429 response
  cy.intercept('POST', '**/auth/token', {
    statusCode: 429,
    body: {
      status: 429,
      message: 'Too Many Requests',
      data: {
        errorCode: 'GLB005',
        messageEN: 'Too many requests, please try again later',
        messageTH: 'คำขอมากเกินไป กรุณาลองใหม่อีกครั้ง',
      },
    },
  }).as('loginTooMany')

  cy.get('input[type="text"]').type('newuser1')
  cy.get('input[type="password"]').type('password123')
  cy.get('button[type="submit"]').click()

  cy.wait('@loginTooMany')

  // ควรเห็น error message
  cy.get('.ti-alert-circle').should('exist')
})

  it('login ล้มเหลวเมื่อ password ผิด', () => {
    cy.get('input[type="text"]').type('newuser1')
    cy.get('input[type="password"]').type('wrongpassword')
    cy.get('button[type="submit"]').click()
    cy.get('.ti-alert-circle').should('exist')
  })

  it('สลับภาษา EN → TH', () => {
    cy.contains('🇹🇭 TH').click()
    cy.contains('เข้าสู่ระบบเพื่อดำเนินการต่อ').should('exist')
    cy.contains('ชื่อผู้ใช้').should('exist')
  })

  it('สลับภาษา TH → EN', () => {
    cy.contains('🇹🇭 TH').click()
    cy.contains('🇺🇸 EN').click()
    cy.contains('sign in to continue').should('exist')
    cy.contains('username').should('exist')
  })

})