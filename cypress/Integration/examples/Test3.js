//Cypress - Spec file for Test1
    
// <reference types="Cypress" />

    describe('Cypress Example Test', function() {
        it('My third Test', function(){
                cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

                //Drop down 
                cy.get('#checkBoxOption1').check().should('be.checked').and('have.value','option1')
                cy.get('#checkBoxOption1').uncheck().should('not.be.checked')
                cy.get('input[type="checkbox"]').check(['option2','option1'])
                cy.get('select').select('option1').should('have.value','option1')   
                //AutoComplete
                cy.get('#autocomplete').type('pi')
                cy.get('.ui-menu-item div').each(($el, index, $list) => {
                      if($el.text()==='Philippines'){
                        $el.click()
                      }
                })
                cy.get('#autocomplete').should('have.value','Philippines')

                //Visible and Invisible
                cy.get('#hide-textbox').click()
                cy.get('#displayed-text').should('not.be.visible')
                cy.get('#show-textbox').click()
                cy.get('#displayed-text').should('be.visible')
            

                //Radio buttons
                cy.get('[value="radio2"]').check().should('be.checked')
                //Window pop up

                cy.get('[Value="Confirm"]').click()
                cy.on('window:alert',(str)=>
                {
                    expect(str).to.equal('Hello , share this practice page and share your knowledge')
                })

                cy.on('window:confirm',(str)=>
                    {
                        expect(str).to.equal('Hello , Are you sure you want to confirm?')
                    })


    })
    })
    
     
