Feature: Api status
    In order to check the status of the api
    As a health check
    I want to check the status of the api

    Scenario: Check the status of the api
        Given I send a GET request to "/backoffice/healthcheck"
        Then the response status code should be 200
        And the response should be empty