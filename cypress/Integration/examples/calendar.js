
// <reference types="Cypress" />
describe('Calendar Tests', () => {
    it('should do something', () => {

        const monthNumber = '6'
        const date = '15'
        const year  = '2027'

        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers/');
        cy.get('.react-date-picker__inputGroup').click();   
        cy.get('.react-calendar__navigation__label__labelText').click();
        cy.get('.react-calendar__navigation__label__labelText').click();
        cy.contains("button",year).click();     
        cy.get('.react-calendar__year-view__months__month').eq(Number(monthNumber)-1).click();        
        cy.contains('abbr',date).click();       
            
    });
});                 