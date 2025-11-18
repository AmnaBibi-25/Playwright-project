import { test, expect } from '@playwright/test';
import { applyLeave, approveLeave, verifyLeaveStatus } from '../actions/leaveActions';
import * as loginActions from '../actions/loginActions';
import leaveData from '../test-data/leave.json';

test.describe.skip('Apply Leave -> Manager Approves Leave -> Employee Confirm Status', () => {
  
    test.use({ storageState: undefined });

    test('End-to-End Leave Process', async ({ browser }) => {
        // Employee logs in and applies for leave
        const employeeContext = await browser.newContext({ storageState: 'employeeAuth.json' });
        const employeePage = await employeeContext.newPage();

        const managerContext = await browser.newContext({ storageState: 'managerAuth.json' });
        const managerPage = await managerContext.newPage();

        //await loginActions.login(page, leaveData.employee.username, leaveData.employee.password);
        await employeePage.goto('index.php/dashboard/index');
        await applyLeave(employeePage, leaveData.leave.type, leaveData.leave.startDate, leaveData.leave.endDate, leaveData.leave.comment);
        expect(await employeePage.locator('text=Pending Approval').isVisible()).toBeTruthy();

        // Manager logs in and approves the leave
        await loginActions.logout(employeePage);
        await loginActions.login(managerPage, leaveData.manager.username, leaveData.manager.password);
        await approveLeave(managerPage);
        expect(await managerPage.locator('text=Approved').isVisible()).toBeTruthy();

        // Employee logs in and verifies leave status
        await loginActions.logout(managerPage);
        await loginActions.login(employeePage, leaveData.employee.username, leaveData.employee.password);
        await verifyLeaveStatus(employeePage);
    });
});