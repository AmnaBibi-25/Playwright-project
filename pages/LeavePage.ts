import { Page } from '@playwright/test';

export const LEAVE_MENU = (page: Page) => page.locator('span.oxd-main-menu-item--name:has-text("Leave")');
export const APPLY_LEAVE_BUTTON = (page: Page) => page.locator('button:has-text("Apply Leave")');
export const LEAVE_TYPE_DROPDOWN = (page: Page) => page.locator('select[name="leaveType"]');
export const START_DATE_INPUT = (page: Page) => page.locator('input[name="startDate"]');
export const END_DATE_INPUT = (page: Page) => page.locator('input[name="endDate"]');
export const COMMENT_INPUT = (page: Page) => page.locator('textarea[name="comment"]');
export const SUBMIT_BUTTON = (page: Page) => page.locator('button:has-text("Submit")');
export const PENDING_LEAVE_REQUEST = (page: Page) => page.locator('tr:has-text("Pending Approval")');
export const APPROVE_BUTTON = (page: Page) => page.locator('button:has-text("Approve")');
export const LEAVE_STATUS = (page: Page) => page.locator('td:has-text("Approved")');