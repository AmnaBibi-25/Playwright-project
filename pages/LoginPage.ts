import { Page } from '@playwright/test';

export const USERNAME = (page: Page) => page.locator('input[name="username"]');
export const PASSWORD = (page: Page) => page.locator('input[name="password"]');
export const LOGIN_BUTTON = (page: Page) => page.locator('button[type="submit"]');
export const WELCOME_MESSAGE = (page: Page) => page.locator('h6.oxd-text--h6'); 
export const LOGOUT_BUTTON = (page: Page) => page.locator('a:has-text("Logout")');
