///<reference types="cypress" />


import HomePage from '../../support/PageObjects/HomePage'
describe('End to end Ecommerce test',()=>{

before(function(){

    cy.fixture('example').then(function(data){
        this.data = data
         this.homepage = new HomePage();
    })

})

    it('Submit order ',function(){
           

            const productName = this.data.productName;

            this.homepage.gotoHomePage()
            const productPage = this.homepage.login(this.data.username, this.data.password)
        
            productPage.productValidation()
            productPage.productLimitation().should('have.length',4)
            productPage.selectProduct(productName)
            productPage.selectFirstProduct()
            const cartPage = productPage.gotoCart()
            cartPage.sumOfProducts().then(function(sum){
                expect(sum).to.be.lessThan(200000)
            
            })

            const ConfirmationPage = cartPage.checkoutItems()
            ConfirmationPage.submitFormDetails()
            ConfirmationPage.getAlertText().contains('Success! Thank you! Your order will be delivered in next few weeks :-).')
          
           
           




    })

})