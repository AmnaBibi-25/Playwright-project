import {expect} from '@playwright/test';  
import * as loginLocators from '../pages/LoginPage'; 

export async function login(username: string, password: string, page: any) {
    await loginLocators.USERNAME(page).fill(username);
    await loginLocators.PASSWORD(page).fill(password);
    await loginLocators.LOGIN_BUTTON(page).click();
    await expect(loginLocators.WELCOME_MESSAGE(page)).toBeVisible();
}
