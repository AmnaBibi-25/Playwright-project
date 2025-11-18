import { Page } from '@playwright/test';
import * as leaveLocators from '../pages/LeavePage';

export async function applyLeave(page: Page, leaveType: string, startDate: string, endDate: string, comment: string) {
    await leaveLocators.LEAVE_MENU(page).click();
    await leaveLocators.APPLY_LEAVE_BUTTON(page).click();
    await leaveLocators.LEAVE_TYPE_DROPDOWN(page).selectOption(leaveType);
    await leaveLocators.START_DATE_INPUT(page).fill(startDate);
    await leaveLocators.END_DATE_INPUT(page).fill(endDate);
    await leaveLocators.COMMENT_INPUT(page).fill(comment);
    await leaveLocators.SUBMIT_BUTTON(page).click();
}

export async function approveLeave(page: Page) {
    await leaveLocators.PENDING_LEAVE_REQUEST(page).click();
    await leaveLocators.APPROVE_BUTTON(page).click();
}

export async function verifyLeaveStatus(page: Page) {
    await leaveLocators.LEAVE_STATUS(page).isVisible();
}