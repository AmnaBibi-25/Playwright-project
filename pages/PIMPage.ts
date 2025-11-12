import { Page } from '@playwright/test';

export const PIM_MENU = (page: Page) => page.locator('span.oxd-main-menu-item--name:has-text("PIM")');
export const ADD_EMPLOYEE_BUTTON = (page: Page) => page.locator('i.bi-plus');
export const FIRST_NAME_INPUT = (page: Page) => page.locator('input[name="firstName"]');
export const MIDDLE_NAME_INPUT = (page: Page) => page.locator('input[name="middleName"]');
export const LAST_NAME_INPUT = (page: Page) => page.locator('input[name="lastName"]');
export const EMPLOYEE_ID_INPUT = (page: Page) => page.locator('input[data-v-1f99f73c]').last();
export const SAVE_BUTTON = (page: Page) => page.locator('button[type="submit"]');
export const SUCCESS_TOAST = (page: Page) => page.locator('p.oxd-text--toast-message');
export const EMPLOYEE_NAME_TITLE = (page: Page) => page.locator('h6.oxd-text--h6.--strong');

export const SEARCH_BUTTON = (page: Page) => page.locator('button[type="submit"]');
export const TABLE_FIRST_ROW = (page: Page) => page.locator('div.oxd-table-body div.oxd-table-card').first();
export const TABLE_ROW_EMPLOYEE_ID = (page: Page) => TABLE_FIRST_ROW(page).locator('div.oxd-table-cell:nth-child(2) div');

export const EMPLOYEE_EDIT_BUTTON = (page: Page) => TABLE_FIRST_ROW(page).locator('i.bi-pencil-fill');
export const DATE_OF_BIRTH_INPUT = (page: Page) => page.locator('input[placeholder="yyyy-mm-dd"]').last();
export const NATIONALITY_DROPDOWN = (page: Page) => page.locator('div.oxd-select-text-input').first();
export const DROPDOWN_OPTION = (page: Page, option: string) => page.getByRole('option', {name: `${option}`});
export const MARITAL_STATUS_DROPDOWN = (page: Page) => page.locator('div.oxd-select-text-input').nth(1);
export const GENDER_RADIO_BUTTON = (page: Page, gender: string) => page.locator(`label:has-text("${gender}") span.oxd-radio-input`);
export const PERSONAL_DETAILS_SAVE_BUTTON = (page: Page) => page.locator('form:has-text("Employee Full NameEmployee") button:has-text("Save")');

export const EMPLOYEE_DELETE_BUTTON = (page: Page) => TABLE_FIRST_ROW(page).locator('i.bi-trash');
export const YES_DELETE_BUTTON = (page: Page) => page.locator('button.oxd-button--label-danger:has-text("Yes, Delete")');
export const NO_RECORDS_FOUND = (page: Page) => page.locator('span:has-text("No Records Found")');