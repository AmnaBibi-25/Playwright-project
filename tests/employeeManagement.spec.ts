import {test} from '@playwright/test';
import * as pimActions from '../actions/pimActions';
const pimData = require('../test-data/pim.json');

test.describe.serial('Employee management tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('index.php/dashboard/index');
    });

    test('Add employee', async ({ page }) => {
    const employeeData = pimData.addEmployee;
    await pimActions.addEmployee(employeeData, page);
    });

    test('Search and edit employee by ID', async ({ page }) => {
        await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
        const editData = pimData.editEmployee;
        await pimActions.editEmployeeDetails(editData, page);
    });

    test('Search and delete employee by ID', async ({ page }) => {
    await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
    await pimActions.deleteEmployeeDetails(page);
    });
})



