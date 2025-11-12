import { chromium, expect } from '@playwright/test';
import * as loginLocators from '../pages/LoginPage'; 
import * as fs from 'fs';

async function signIn() {
    const storagePath = 'auth.json';
    if (fs.existsSync('auth.js')) {
    fs.unlinkSync('auth.js');
  }
    const credentials = JSON.parse(fs.readFileSync('test-data/login.json', 'utf-8'));
    const browser = await chromium.launch({headless: true});
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginLocators.USERNAME(page).fill(credentials.username);
    await loginLocators.PASSWORD(page).fill(credentials.password);
    await loginLocators.LOGIN_BUTTON(page).click();
    await expect(loginLocators.WELCOME_MESSAGE(page)).toBeVisible();
    await page.context().storageState({path: 'auth.json'});
    await browser.close();
}

export default signIn;
