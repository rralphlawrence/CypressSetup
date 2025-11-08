

    class ConfirmationPage {

            submitFormDetails(){
               
              cy.SubmitFormDetails()
            }

            getAlertText(){
               return cy.get('.alert')
            }
      
        }
    export default ConfirmationPage;