Feature: Login

  Scenario: Buyer logs in with valid credentials
    Given I am on the login page
    When I log in with "standard_user" and "secret_sauce"
    Then I should see the products page

  Scenario: Locked user cannot log in
    Given I am on the login page
    When I log in with "locked_out_user" and "secret_sauce"
    Then I should see the error "Sorry, this user has been locked out."
    