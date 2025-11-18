# Test Plan: Search Employee Functionality

## Overview
This test plan outlines the scenarios for testing the "Search Employee" functionality on the OrangeHRM demo website. The feature allows users to search for employees by various criteria, such as Employee ID, Name, and other attributes.

## Assumptions
- The user is logged in and navigated to the "PIM" (Personal Information Management) section.
- The test environment is pre-seeded with employee data.
- The base URL is set to `https://opensource-demo.orangehrmlive.com/web/`.

## Test Scenarios

### 1. Search by Valid Employee ID
**Steps:**
1. Navigate to the "PIM" section.
2. Enter a valid Employee ID in the search field.
3. Click the "Search" button.

**Expected Results:**
- The employee with the matching Employee ID is displayed in the results table.
- The table shows correct details (e.g., Name, Job Title).

### 2. Search by Invalid Employee ID
**Steps:**
1. Navigate to the "PIM" section.
2. Enter an invalid Employee ID in the search field.
3. Click the "Search" button.

**Expected Results:**
- No results are displayed.
- A "No Records Found" message is shown.

### 3. Search by Partial Name
**Steps:**
1. Navigate to the "PIM" section.
2. Enter a partial name (e.g., "John") in the search field.
3. Click the "Search" button.

**Expected Results:**
- All employees with names matching the partial input are displayed.
- Results are sorted alphabetically by default.

### 4. Search with Empty Input
**Steps:**
1. Navigate to the "PIM" section.
2. Leave all search fields empty.
3. Click the "Search" button.

**Expected Results:**
- All employees are displayed in the results table.

### 5. Search with Special Characters
**Steps:**
1. Navigate to the "PIM" section.
2. Enter special characters (e.g., `@#$%`) in the search field.
3. Click the "Search" button.

**Expected Results:**
- No results are displayed.
- A "No Records Found" message is shown.

### 6. Search with SQL Injection Input
**Steps:**
1. Navigate to the "PIM" section.
2. Enter SQL injection strings (e.g., `1 OR 1=1`) in the search field.
3. Click the "Search" button.

**Expected Results:**
- No results are displayed.
- The application does not crash or behave unexpectedly.

### 7. Search with Leading/Trailing Spaces
**Steps:**
1. Navigate to the "PIM" section.
2. Enter a valid Employee ID or Name with leading/trailing spaces.
3. Click the "Search" button.

**Expected Results:**
- The spaces are trimmed, and the correct results are displayed.

### 8. Search with Case Insensitivity
**Steps:**
1. Navigate to the "PIM" section.
2. Enter an Employee Name in uppercase or lowercase.
3. Click the "Search" button.

**Expected Results:**
- The search is case-insensitive, and matching results are displayed.

### 9. Search with Multiple Filters
**Steps:**
1. Navigate to the "PIM" section.
2. Enter values in multiple fields (e.g., Employee ID and Name).
3. Click the "Search" button.

**Expected Results:**
- Results matching all criteria are displayed.

### 10. Verify Search Performance
**Steps:**
1. Navigate to the "PIM" section.
2. Enter a valid Employee ID or Name.
3. Click the "Search" button.

**Expected Results:**
- Results are displayed within 2 seconds.

## Edge Cases
- Searching with extremely long input strings.
- Searching immediately after clearing input fields.
- Searching while the page is still loading.

## Success Criteria
- All test scenarios pass without errors.
- The search functionality behaves as expected under normal and edge-case conditions.
- No security vulnerabilities (e.g., SQL injection) are exploitable.

## Tools and References
- Playwright Test Runner
- Test Data: `test-data/pim.json`
- Actions: `actions/pimActions.ts`
- Locators: `pages/PIMPage.ts`