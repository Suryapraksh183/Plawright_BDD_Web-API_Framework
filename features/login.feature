@login @regression
Feature: Login Functionality
  As a registered user
  I want to be able to log in to the application
  So that I can access my account

  Background:
    Given I am on the login page

  @smoke @sanity
  Scenario: Successful login with valid credentials
    When I enter username "admin@example.com" and password "password123"
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message

  @smoke
  Scenario: Successful login using environment credentials
    When I login as "admin"
    Then I should be redirected to the dashboard

  @negative
  Scenario: Login fails with invalid credentials
    When I enter username "wrong@example.com" and password "wrongpassword"
    And I click the login button
    Then I should see an error message

  @negative
  Scenario Outline: Login fails with missing fields
    When I enter username "<username>" and password "<password>"
    And I click the login button
    Then I should see an error message

    Examples:
      | username              | password |
      |                       | pass123  |
      | user@example.com      |          |
      |                       |          |

  @smoke
  Scenario: Logout after successful login
    When I login as "admin"
    Then I should be redirected to the dashboard
    When I click the logout button
    Then I should be redirected to the login page
