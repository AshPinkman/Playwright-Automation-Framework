Feature: WebdriverUniversity.com - Contact Us Page

  Background: Pre Conditions
    Given I navigate to the webdriveruniversity homepage
    When I click on the contact us button
    When I switch to new browser tab

  Scenario: Valid Contact Us Form Submission
    And I type a first name
    And I type a last name
    And I enter an email address
    And I type a comment
    And I click on the submit button
    Then I should be presented with a successful contact us submission message

  @smoke
  Scenario: Invalid Contact Us Form Submission
    And I type a first name
    And I type a last name
    #And I enter an email address
    And I type a comment
    And I click on the submit button
    Then I should be presented with a unsuccessful contact us submission message

  @smoke
  Scenario: Valid Contact Us Form Submission - using specific data
    And I type a specific first name "Sarah"
    And I type a specific last name "Woods"
    And I enter a specific email address "sarah_woods@google.com"
    And I type a specific text "Hello World" and a number 2 within the comment input field
    And I click on the submit button
    Then I should be presented with a successful contact us submission message

  @smoke
  Scenario: Valid Contact Us Form Submission - using random data
    And I type a random first name
    And I type a random last name
    And I enter a random email address
    And I type a comment
    And I click on the submit button
    Then I should be presented with a successful contact us submission message

  
  Scenario Outline: Validate Contact Us Page - using examples
    And I type a first name '<firstname>' and a last name '<lastname>'
    And I type a email address '<emailAddress>' and a comment '<comment>'
    And I click on the submit button
    Then I should be presented with header text '<message>'

    Examples:
      | firstname | lastname | emailAddress         | comment     | message                       |
      | John      | Jones    | john_jones@gmail.com | Hello World | Thank You for your Message!   |
      | Mia       | Carter   | mia_carter@gmail.com | Hello World | Thank You for your Message!   |
      | Grace     | Hudson   | grace_hudson         | Hello World | Invalid email address         |
