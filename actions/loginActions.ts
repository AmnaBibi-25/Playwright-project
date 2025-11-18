import {expect} from '@playwright/test';  
import * as loginLocators from '../pages/LoginPage'; 

export async function login(page: any, username: string, password: string) {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginLocators.USERNAME(page).fill(username);
    await loginLocators.PASSWORD(page).fill(password);
    await loginLocators.LOGIN_BUTTON(page).click();
    //await expect(loginLocators.WELCOME_MESSAGE(page)).toBeVisible();
    await loginLocators.WELCOME_MESSAGE(page).waitFor({ state: 'visible' });
}

export async function logout(page: any) {
    await loginLocators.LOGOUT_BUTTON(page).click();
    await expect(loginLocators.LOGIN_BUTTON(page)).toBeVisible();
}
