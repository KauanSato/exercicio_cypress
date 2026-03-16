describe("Teste da lista de Contato", () => {
    beforeEach(() => {
        cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
        cy.screenshot("teste-inicio")// criando um screenshot do inicio
    });

    it("Deve incluir informações no formulário", () => {
        cy.get('input[type="text"]').type("Kauan Sato"); // Preencher o campo de nome
        cy.get('input[type="email"]').type("kauanSato@gmail.com"); // Preencher o campo de e-mail
        cy.get('input[type="tel"]').type("9912345678"); // Preencher o campo de telefone
        cy.contains("Adicionar").click(); // Clicar no botão de adicionar
        cy.screenshot("teste-incluir"); // criando um screenshot da inclusão
    });

    it("Deve alterar a informação do Contato", () => {
        cy.get(":nth-child(2) > .sc-gueYoa > .edit").click(); // Clicar no botão de editar do segundo item da lista
        cy.get('input[type="text"]').clear().type("Kauan Sato2"); // Limpar e preencher o campo de nome
        cy.get('input[type="email"]').clear().type("=Kauan.Sato@ebac.com.br"); // Limpar e Preencher o campo de e-mail
        cy.get('input[type="tel"]').clear().type("9987654321"); // Limpar e Preencher o campo de telefone
        cy.screenshot("teste-editar"); // criando um screenshot da edição
        cy.get(".alterar").click(); // Clicar no botão de salvar (ou qualquer botão que finalize a edição)
    });

    it("Deve remover um contato da lista", () => {
        cy.get(":nth-child(2) > .sc-gueYoa > .delete").click(); // Clicar no botão de remover o contato da lista
        cy.screenshot("teste-remover"); // criando um screenshot da Deletar
    });
});