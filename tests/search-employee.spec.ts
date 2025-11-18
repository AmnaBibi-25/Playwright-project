import { test, expect } from '@playwright/test';
import * as pimActions from '../actions/pimActions';
import * as pimLocators from '../pages/PIMPage';
const pimData = require('../test-data/pim.json');

test.describe.skip('Search Employee Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('index.php/dashboard/index');
  });

  test('Search by Valid Employee ID', async ({ page }) => {
    await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
    await expect(pimLocators.TABLE_ROW_EMPLOYEE_ID(page)).toHaveText(pimData.addEmployee.employeeId);
  });

  test('Search by Invalid Employee ID', async ({ page }) => {
    await pimActions.searchEmployee('INVALID_ID', page);
    await expect(pimLocators.NO_RECORDS_FOUND(page)).toBeVisible();
  });

  test('Search by Partial Name', async ({ page }) => {
    await pimActions.searchEmployee('John', page);
    await expect(pimLocators.TABLE_FIRST_ROW(page)).toBeVisible();
  });

  test('Search with Empty Input', async ({ page }) => {
    await pimActions.searchEmployee('', page);
    await expect(pimLocators.TABLE_FIRST_ROW(page)).toBeVisible();
  });

  test('Search with Special Characters', async ({ page }) => {
    await pimActions.searchEmployee('@#$%', page);
    await expect(pimLocators.NO_RECORDS_FOUND(page)).toBeVisible();
  });

  test('Search with SQL Injection Input', async ({ page }) => {
    await pimActions.searchEmployee('1 OR 1=1', page);
    await expect(pimLocators.NO_RECORDS_FOUND(page)).toBeVisible();
  });

  test('Search with Leading/Trailing Spaces', async ({ page }) => {
    await pimActions.searchEmployee('  ' + pimData.addEmployee.employeeId + '  ', page);
    await expect(pimLocators.TABLE_ROW_EMPLOYEE_ID(page)).toHaveText(pimData.addEmployee.employeeId);
  });

  test('Search with Case Insensitivity', async ({ page }) => {
    await pimActions.searchEmployee(pimData.addEmployee.employeeId.toLowerCase(), page);
    await expect(pimLocators.TABLE_ROW_EMPLOYEE_ID(page)).toHaveText(pimData.addEmployee.employeeId);
  });

  test('Search with Multiple Filters', async ({ page }) => {
    await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
    await expect(pimLocators.TABLE_ROW_EMPLOYEE_ID(page)).toHaveText(pimData.addEmployee.employeeId);
  });

  test('Verify Search Performance', async ({ page }) => {
    const start = Date.now();
    await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(2000);
  });
});