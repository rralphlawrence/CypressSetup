
import { Given, Then, When, And } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../../../support/PageObjects/HomePage";
import ConfirmationPage from "../../../../support/PageObjects/ConfirmationPage";


const homepage = new HomePage();

Given('I open Ecommerce page', () => {

    homepage.gotoHomePage()

});

When('I login to application', function () {

    this.productPage = homepage.login(this.data.username, this.data.password)

    this.productPage.productValidation()
    this.productPage.productLimitation().should('have.length', 4)
});

When('I login to application portal', function (dataTable) {

    this.productPage = homepage.login(dataTable.rawTable[1][0],dataTable.rawTable[1][1])

    this.productPage.productValidation()    
    this.productPage.productLimitation().should('have.length', 4)
});


When('I add products to cart and checkout', function () {
    const productName = this.data.productName;
    this.productPage.selectProduct(productName)
    this.productPage.selectFirstProduct()
    this.cartPage = this.productPage.gotoCart()

})

When('Validate the total price limit', function () {
    this.cartPage.sumOfProducts().then(function (sum) {
        expect(sum).to.be.lessThan(200000)

    })

})

Then('select the country submit and verify the purchase', function () {
    
    this.ConfirmationPage = this.cartPage.checkoutItems()
    this.ConfirmationPage.submitFormDetails()
    this.ConfirmationPage.getAlertText().contains('Success! Thank you! Your order will be delivered in next few weeks :-).')
})


