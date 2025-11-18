import {test} from '@playwright/test';
import * as pimActions from '../actions/pimActions';
const pimData = require('../test-data/pim.json');

test.describe.skip('Employee management tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('index.php/dashboard/index');
    });

    test('Add employee', async ({ page }) => {
    const employeeData = pimData.addEmployee;
    await pimActions.addEmployee(employeeData, page);
    });

    test.skip('Search and edit employee by ID', async ({ page }) => {
        await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
        const editData = pimData.editEmployee;
        await pimActions.editEmployeeDetails(editData, page);
    });

    test.skip('Search and delete employee by ID', async ({ page }) => {
    await pimActions.searchEmployee(pimData.addEmployee.employeeId, page);
    await pimActions.deleteEmployeeDetails(page);
    });
})



