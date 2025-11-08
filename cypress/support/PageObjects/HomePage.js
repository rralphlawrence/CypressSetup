import ProductPage from '../../support/PageObjects/ProductPage'


    class HomePage{
        
        gotoHomePage(){
            cy.visit(Cypress.env('url')+'/loginpagePractise/#')
        }

        login(username, password){
            cy.get("input[type='text']").type(username);
            cy.get('#password').type(password);
            cy.contains('Sign In').click();    
            return new ProductPage();
        }
       


    }
    export default HomePage;



    