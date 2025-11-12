import {expect} from '@playwright/test';  
import * as pimLocators from '../pages/PIMPage';
import { PIMData } from '../types/pim';

export async function addEmployee(params: PIMData, page: any) {
    await pimLocators.PIM_MENU(page).click();
    await pimLocators.ADD_EMPLOYEE_BUTTON(page).click();
    await pimLocators.FIRST_NAME_INPUT(page).fill(params.firstName);
    await pimLocators.MIDDLE_NAME_INPUT(page).fill(params.middleName);
    await pimLocators.LAST_NAME_INPUT(page).fill(params.lastName);
    await pimLocators.EMPLOYEE_ID_INPUT(page).clear();
    await pimLocators.EMPLOYEE_ID_INPUT(page).fill(params.employeeId)
    await pimLocators.SAVE_BUTTON(page).click();
    await expect(pimLocators.SUCCESS_TOAST(page)).toHaveText('Successfully Saved');
    await page.waitForLoadState('networkidle');
    await expect(pimLocators.EMPLOYEE_NAME_TITLE(page)).toHaveText(`${params.firstName} ${params.middleName} ${params.lastName}`);
}

export async function searchEmployee(employeeId: string, page: any) {
    await pimLocators.PIM_MENU(page).click();
    await pimLocators.EMPLOYEE_ID_INPUT(page).fill(employeeId);
    await pimLocators.SEARCH_BUTTON(page).click();
    //await page.waitForLoadState('networkidle');
    await page.waitForTimeout(5000);
    await expect(pimLocators.TABLE_ROW_EMPLOYEE_ID(page)).toHaveText(employeeId);
}

export async function editEmployeeDetails(params: PIMData, page: any) {
    await pimLocators.EMPLOYEE_EDIT_BUTTON(page).click();
    await pimLocators.FIRST_NAME_INPUT(page).fill(params.firstName);
    await pimLocators.MIDDLE_NAME_INPUT(page).fill(params.middleName);
    await pimLocators.LAST_NAME_INPUT(page).fill(params.lastName);
    await pimLocators.NATIONALITY_DROPDOWN(page).click();
    await pimLocators.DROPDOWN_OPTION(page, params.nationality).click();
     await pimLocators.MARITAL_STATUS_DROPDOWN(page).click();
    await pimLocators.DROPDOWN_OPTION(page, params.maritalStatus).click();
    if(params.gender === 'Male') {
        await pimLocators.GENDER_RADIO_BUTTON(page, 'Male').click();
    } else if(params.gender === 'Female') {
        await pimLocators.GENDER_RADIO_BUTTON(page, 'Female').click();
    }
    await pimLocators.PERSONAL_DETAILS_SAVE_BUTTON(page).click();
    await expect(pimLocators.SUCCESS_TOAST(page)).toHaveText('Successfully Updated');
}

export async function deleteEmployeeDetails(page: any) {
    await pimLocators.EMPLOYEE_DELETE_BUTTON(page).click();
    await pimLocators.YES_DELETE_BUTTON(page).click();
    await expect(pimLocators.SUCCESS_TOAST(page)).toHaveText('Successfully Deleted');
    await expect(pimLocators.TABLE_ROW_EMPLOYEE_ID(page)).toHaveCount(0);
    await expect(pimLocators.NO_RECORDS_FOUND(page)).toBeVisible();
}