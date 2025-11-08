Feature: Ecommerce end to end validation

@Regression
    Scenario: Deliver ecommerce products
        Given I open Ecommerce page
        When I login to application
        When I add products to cart and checkout
        When Validate the total price limit
        Then select the country submit and verify the purchase

@Smoke
    Scenario: Deliver ecommerce products with different user
        Given I open Ecommerce page
        When I login to application portal
    | username           | password |
    | rahulshettyacademy | learning |
        When I add products to cart and checkout
        When Validate the total price limit
        Then select the country submit and verify the purchase


