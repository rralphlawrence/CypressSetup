//Cypress - Spec file for Test1
    
// <reference types="Cypress" />

    describe('Cypress Example Test', function() {
        it('My First Test', function(){
                cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
                cy.get ('.search-keyword').type('ca')
                cy.wait(2000)
                cy.get('.products').as('productLocator')
                cy.get('.product').should('have.length',5) 
                cy.get('.product:visible').should('have.length',4) 
                cy.get('@productLocator').find('.product').should('have.length',4)
                cy.get(':nth-child(3) > .product-action > button').click()
                cy.get('@productLocator').find('.product').each(($el, index, $list) => {
                    const textVeg=$el.find('h4.product-name').text()
                    if(textVeg.includes('Cashews')){
                        cy.wrap($el).find('button').click()
                    }
            }
            ,)
        //NICE NICE
        cy.get('.brand').should('have.text','GREENKART')
    })
    })
    
     
