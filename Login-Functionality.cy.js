describe('Login Functionality', () => {
    it('should load the homepage, and click the "form authentication example"', () => {
        cy.visit('https://the-internet.herokuapp.com/');
        cy.get('#content > ul > li:nth-child(21) > a').click(); //Click the Form Authentication Example
    });    

    
    it('Verify User Can Login', () => {
        cy.visit('https://the-internet.herokuapp.com/');
        cy.get('#content > ul > li:nth-child(21) > a').click();
        cy.get('#username').type('tomsmith'); //Input username
        cy.get('#password').type('SuperSecretPassword!'); //Input password
        cy.get('.fa').click(); //Click Login Button
     });


    it('Verify the message alert is visible', () => {
        cy.visit('https://the-internet.herokuapp.com/');
        cy.get('#content > ul > li:nth-child(21) > a').click();
        cy.get('#username').type('tomsmith'); //Input username
        cy.get('#password').type('SuperSecretPassword!'); //Input password
        cy.get('.fa').click(); //Click Login Button
        cy.get('#flash').should('be.visible'); //Message alert is visible

    });
});