# BigHappy Playwright Assignment

## Project Overview

This repository contains an automation framework developed using **Playwright with TypeScript**. The framework covers both **API Automation** and **UI Automation** using the **Page Object Model (POM)** design pattern. A GitHub Actions workflow is configured to execute both test suites automatically on every push and pull request.

---

## Tech Stack

- Playwright
- TypeScript
- GitHub Actions
- Page Object Model (POM)

---

## Project Structure

```
pages/
tests/
├── api/
└── ui/
test-data/
utils/
.github/
└── workflows/
```

---

## Why I picked these targets and frameworks

### UI Automation

I selected **SauceDemo** because it is a stable public application specifically designed for automation practice. It provides a complete e-commerce workflow including login, product selection, cart management, checkout, and order completion, allowing realistic end-to-end automation.

### API Automation

I used Playwright's **APIRequestContext** because it allows API testing within the same framework used for UI automation. This removes the need for maintaining multiple automation frameworks while enabling both API and UI tests to share common tooling and reporting.

### Why Playwright

I chose Playwright because it provides:

- Fast and reliable execution
- Cross-browser support
- Built-in auto waiting
- Excellent API testing capabilities
- Parallel test execution
- Rich HTML reporting
- Strong TypeScript support

These features improve test reliability, reduce maintenance effort, and make Playwright well suited for modern automation projects.

---

## How I would triage a flaky test

If a flaky test appeared in this framework, my investigation would follow these steps:

1. Reproduce the failure locally by executing the test multiple times.
2. Review Playwright traces, screenshots, videos, and logs.
3. Verify whether the failure is caused by the application or the automation.
4. Check for synchronization issues such as missing waits or unstable locators.
5. Replace brittle selectors with reliable locators using Playwright's recommended locator strategies.
6. Isolate any external dependencies or test data issues.
7. Fix the root cause rather than increasing timeouts or adding unnecessary retries.
8. Monitor the test over multiple executions before considering it stable.

---

## How I would scale this framework from 1 QA engineer to 5

If the team expanded, I would evolve the framework by:

- Introducing reusable fixtures and common utilities.
- Organizing tests by business modules.
- Maintaining separate environments (QA, UAT, Production) through configuration files.
- Externalizing test data for easier maintenance.
- Integrating reporting tools such as Allure or Extent Reports.
- Running tests in parallel through GitHub Actions.
- Enforcing pull request reviews and coding standards.
- Adding linting and static code analysis to maintain code quality.
- Executing smoke tests on every pull request and full regression suites on scheduled builds.

This approach would enable multiple QA engineers to contribute efficiently while keeping the automation framework maintainable, scalable, and easy to support as the project evolves.

---


