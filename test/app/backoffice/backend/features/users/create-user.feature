Feature: Create a new user
  In order to have users in the platform
  As a user with admin permissions
  I want to create a new user

  Scenario: A valid non existing user
    Given I send a POST request to "/backoffice/users" with body:
    """
    {
      "id": "ef8ac118-8d7f-49cc-abec-78e0d05af80a",
      "name": "The best user",
      "email": "thebestuser@example.com"
    }
    """
    Then the response status code should be 201
    And the response should be empty
