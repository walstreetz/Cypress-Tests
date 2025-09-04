This repository contains Cypress end-to-end tests for the assessment.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Setup

1. Clone the repository:
    ```
    git clone <your-repo-url>
    cd <your-repo-folder>
    ```

2. Install dependencies:
    ```
    npm install
    ```

## Running Tests

- To open the Cypress Test Runner:
  ```
  npx cypress open
  ```

- To run tests in headless mode:
  ```
  npx cypress run
  ```

## Folder Structure

- `cypress/` - Contains test specs and support files.
- `cypress.config.js` or `cypress.json` - Cypress configuration.
