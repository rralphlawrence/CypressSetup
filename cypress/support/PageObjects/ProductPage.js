import CartPage from '../../support/PageObjects/CartPage'


    class ProductPage{


        productValidation(){
            cy.get('h1 ,my-4').should('have.text','Shop Name')
            cy.contains('Shop Name').should('be.visible')
        }

        productLimitation(){
           return cy.get('App-card')
        }

        selectFirstProduct(){
            cy.get('App-card').eq(0).contains('button','Add').click()
        }
        selectProduct(productName){
            cy.get('App-card').filter(`:contains("${productName}")`).then($element =>{   
                cy.wrap($element).should
                ('have.length',1)
                cy.wrap($element).contains('button','Add').click()    
            })
        }

        gotoCart(){
            cy.contains('a','Checkout').click()
            return new CartPage();
        }   
    }

     export default ProductPage;