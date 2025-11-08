// <reference types="Cypress" />

describe('Cypress Example Test', function() {
    it('My third Test', function(){
            cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
            cy.get('#opentab').then (function (el)  
              {
                const url=el.prop('href')
                cy.visit(url)
                cy.origin(url,()=>{
                    cy.get(".navbar-nav a[href*='about']").click()
                })

            })


    })
})
