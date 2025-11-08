//Cypress - Spec file for Test1
    
// <reference types="Cypress" />

    describe('Cypress Example Test', function() {
        it('My third Test', function(){
                cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
                cy.get('#opentab').invoke('removeAttr','target').click()  

                cy.origin('https://www.qaclickacademy.com/',() =>{
                    cy.get('#navbarSupportedContent a[href*="about.html"]').click()
                    cy.get('.page-banner-cont h2').should('contain.text','About Us')


                })
                
              
                


    })
    })
    
     
