describe('Counter', () => {
  it('increments when its button is clicked', () => {
    cy.visit('/')

    cy.contains('button', /^Count is 0$/).click()

    cy.contains('button', /^Count is 1$/).should('be.visible')
  })
})
