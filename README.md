# Full-Stack API & E2E Testing

A full-stack web application demonstrating practical API integration, automated API testing, and end-to-end testing in a React and Express application.

The project focuses on software quality and testing across multiple layers of a modern web application, from backend API behavior to complete browser-based user workflows.

## Overview

Modern web applications require more than individual unit tests. Backend APIs, frontend behavior, and complete user journeys all need to work correctly together.

This project demonstrates a layered testing approach covering both API-level and end-to-end application behavior.

```text
Frontend
   |
   | HTTP Requests
   v
REST API
   |
   v
Backend Services

Testing
   |
   +---- API Tests
   |
   +---- End-to-End Tests
             |
             v
        Browser Workflow
```

The application uses a React frontend and an Express/TypeScript backend, with automated tests validating behavior at different levels of the system.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite

### Backend

- Node.js
- Express
- TypeScript
- REST APIs

### Testing

- Playwright
- API Testing
- End-to-End Testing
- Automated Test Scenarios

### Development

- Git
- GitHub
- npm
- Environment-based configuration

## Testing Strategy

The project separates testing into two main levels.

### API Testing

API tests validate backend endpoints independently from the browser interface.

They help verify:

- HTTP request handling
- API responses
- Expected status codes
- Backend behavior
- Error scenarios
- Communication between application layers

This allows backend problems to be detected without depending on the frontend interface.

### End-to-End Testing

End-to-end tests validate the application from the user's perspective.

Playwright is used to automate browser interactions and verify complete workflows across the frontend and backend.

```text
User Action
    |
    v
React UI
    |
    v
HTTP Request
    |
    v
Express API
    |
    v
Response
    |
    v
Updated UI
    |
    v
Playwright Assertion
```

This approach verifies that the individual application components work correctly when integrated into a complete system.

## Project Structure

```text
fullstack-api-e2e-testing/
|
|-- client/
|   |-- src/
|   |-- public/
|   `-- ...
|
|-- server/
|   |-- src/
|   `-- ...
|
|-- tests/
|   |-- api/
|   `-- e2e/
|
|-- playwright.config.ts
|-- package.json
|-- .env
|-- .env.production
`-- README.md
```

The project separates application code and automated tests so each testing layer has a clear responsibility.

## Running the Project

### Prerequisites

Make sure you have installed:

- Node.js
- npm

Clone the repository:

```bash
git clone https://github.com/Minoovn/fullstack-api-e2e-testing.git
cd fullstack-api-e2e-testing
```

Install the required dependencies according to the frontend and backend package configuration.

Start the backend and frontend development environments before running browser-based tests.

## Running the Tests

The repository contains separate API and end-to-end test suites.

### API Tests

API tests are located in:

```text
tests/api/
```

These tests validate backend API behavior without requiring complete browser interaction.

### End-to-End Tests

End-to-end tests are located in:

```text
tests/e2e/
```

Playwright executes browser-based scenarios against the running application.

The Playwright configuration is defined in:

```text
playwright.config.ts
```

## What This Project Demonstrates

This project demonstrates practical experience with:

- Full-stack application architecture
- React and TypeScript development
- Node.js and Express backend development
- REST API integration
- API testing
- End-to-end testing
- Playwright
- Browser automation
- Testing frontend-backend integration
- Debugging failures across application layers
- Structuring automated test suites
- Software quality assurance

## Why Multiple Testing Layers?

Testing only the user interface can make failures difficult to diagnose.

Testing only the API does not guarantee that the complete application works correctly from a user's perspective.

Using both API and end-to-end testing provides broader confidence:

```text
API Tests
   |
   | Validate backend behavior
   v
Backend Confidence

        +

E2E Tests
   |
   | Validate complete user workflows
   v
Application Confidence
```

This layered approach makes it easier to identify whether a failure originates from the backend API, frontend integration, or complete application workflow.

## Learning Outcomes

Through this project, I gained hands-on experience with:

- Designing automated API tests
- Building end-to-end test scenarios
- Using Playwright for browser automation
- Testing REST APIs
- Testing full-stack application workflows
- Working with React and Express applications
- Identifying failures across frontend and backend boundaries
- Structuring maintainable automated tests
- Understanding the role of testing in software engineering

## Project Context

This project was developed as part of my software testing studies at Oulu University of Applied Sciences.

I have kept and refined the project as part of my software engineering portfolio because it demonstrates testing beyond isolated code units and shows how API and end-to-end testing can be applied to a full-stack application.

## Author

**Minou Vahedinezhad**

Software Engineering / Full-Stack / AI Engineering

[GitHub](https://github.com/Minoovn)  
[LinkedIn](https://www.linkedin.com/in/minou-vahedinezhad-10a852268)
