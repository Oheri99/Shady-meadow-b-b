Automation Test Suite for automationintesting.online

Project Overview



 Automation Test Suite – automationintesting.online

 The suite is built using **Playwright** and includes automated testing for booking flows, authentication, the contact form, and basic performance metrics.

[automationintesting.online](http://automationintesting.online).



---

 Project Overview

The test suite aims to ensure reliability and stability in the following areas:

- 🛏️ Booking creation flow (user-facing)
- 🧑‍💼 Admin booking management
- ✉️ Contact form submissions
- 🔐 Basic authentication
- ⚡ Page load times

---

## 📂 Project Structure

automation-test-suite/
├── test-plan.md
├── bug-reports/
│ ├── bug-001.md
│ └── bug-002.md
└── tests/
├── functional/
│ ├── booking_form.spec.ts
│ └── contact_form.spec.ts
└── non-functional/
└── test_performance.spec.js



---

## 🛠 Tools & Technologies

| Type               | Tool             | Reason                                                                 |
|--------------------|------------------|------------------------------------------------------------------------|
| Automation Framework | Playwright       | Cross-browser support, excellent debugging, parallel execution         |
| Test Runner        | Playwright Test  | Native integration, built-in assertions                                |
| CI/CD              | GitHub Actions   | Seamless integration with GitHub, auto-triggered test runs             |
| Reporting          | HTML Reports     | Clear and visual feedback on test results                              |

---

## 📑 Test Plan Summary (`test-plan.md`)

### ✅ Scope:
- Functional: Booking flow, contact form
- Non-functional: Page load performance

### 🧩 Critical Functionality:
- Booking creation and management
- Contact form validation and submission
- Authentication flow

### 🧪 Test Types:
- End-to-End (E2E)
- Functional UI tests
- Accessibility (planned)
- Load/performance checks

### 🌐 Browsers Covered:
- Chromium (default)
- Firefox
- WebKit (optional/configurable)

---

## 🐛 Sample Bug Reports

### `bug-reports/bug-001.md`

- **Title:** Contact form does not enforce email validation  
- **Steps to Reproduce:**
  1. Go to Contact page
  2. Enter invalid email (e.g., `not0anemail`)
  3. Submit the form  
- **Expected Result:** Validation error for incorrect email  
- **Actual Result:** Form submits with no validation  
- **Severity:** Medium

---

### `bug-reports/bug-002.md`

- **Title:** “Reserve Now” page fails to load – 500 Internal Server Error  
- **Steps to Reproduce:**
  1. Navigate to the “Reserve Now” page via homepage/nav
  2. Observe the load behavior  
- **Expected Result:** Reservation form should appear  
- **Actual Result:** Page fails with a 500 error  
- **Severity:** Blocker  
- **Notes:** This blocks all reservation attempts and impacts key functionality.

---

## 🚀 Running Tests Locally

### 🔧 Prerequisites

- Node.js ≥ 18.x
- npm or yarn
- [Playwright installed](https://playwright.dev/docs/intro)

### 🧪 Run all tests

npx playwright test - used








