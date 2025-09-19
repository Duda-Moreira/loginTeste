describe('Tela de login', () => {
  it('Realização do login com sucesso', () => {
    cy.visit('/')
    cy.get("#email").type("bostacaralhenta@gmail.com")
    cy.get("#senha").type("123456")
    cy.get(".btn").click()

    cy.contains("Login bem-sucedido!").should("be.visible")
  })
})