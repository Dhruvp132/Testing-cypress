describe('Testing app', () => {
  beforeEach(() => {
    cy.visit('site.xyz')
  })

  it('is able to log in', () => {
    cy.contains('Login').should('exist')
    cy.contains('Login').click()
    // cy.contains('Signin to your Account').should('exist', { timeout: 10000 })
    cy.get('#email').type('raddom@gmail.com');

    // Fill in the password field
    cy.get('#password').type('2345');

    cy.get('button').eq(4).click()

    cy.contains('View Content').should("exist", {timeout: 10000})
  })

})
