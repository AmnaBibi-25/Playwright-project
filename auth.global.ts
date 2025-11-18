import { chromium, expect } from '@playwright/test';
import * as loginLocators from './pages/LoginPage'; 
import * as fs from 'fs';

async function signIn(username: string, password: string, storageFile: string) {
    //const storagePath = 'auth.json';
    if (fs.existsSync(storageFile)) {
    fs.unlinkSync(storageFile);
  }
    const browser = await chromium.launch({headless: true});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginLocators.USERNAME(page).fill(username);
    await loginLocators.PASSWORD(page).fill(password);
    await loginLocators.LOGIN_BUTTON(page).click();
    await expect(loginLocators.WELCOME_MESSAGE(page)).toBeVisible();
    await context.storageState({path: storageFile});
    await browser.close();
}

export default signIn;
