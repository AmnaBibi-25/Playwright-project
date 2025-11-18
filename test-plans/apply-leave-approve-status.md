# Test Plan: Apply Leave -> Manager Approves Leave -> Employee Confirm Status

## Objective
To verify the end-to-end functionality of the leave application process, including applying for leave, manager approval, and employee confirmation of leave status.

## Test Scenarios

### 1. Employee Applies for Leave
**Steps:**
1. Log in as an employee.
2. Navigate to the "Leave" section.
3. Click on "Apply Leave."
4. Select leave type (e.g., Annual Leave).
5. Choose start and end dates.
6. Add a comment (optional).
7. Submit the leave application.

**Expected Results:**
- Leave application is submitted successfully.
- Confirmation message is displayed.
- Leave request appears in the "My Leave" section with status "Pending Approval."

### 2. Manager Approves Leave
**Steps:**
1. Log in as a manager.
2. Navigate to the "Leave" section.
3. View the "Pending Leave Requests."
4. Select the leave request submitted by the employee.
5. Approve the leave request.

**Expected Results:**
- Leave request status changes to "Approved."
- Notification is sent to the employee.

### 3. Employee Confirms Leave Status
**Steps:**
1. Log in as the employee.
2. Navigate to the "My Leave" section.
3. Verify the status of the leave request.

**Expected Results:**
- Leave request status is displayed as "Approved."

## Assumptions
- Employee and manager accounts are pre-configured.
- Leave types are predefined in the system.
- Notifications are enabled in the application.

## Success Criteria
- All steps execute without errors.
- Leave status transitions correctly through each stage.
- Notifications are sent and received as expected.

## Failure Conditions
- Errors during leave application submission.
- Manager unable to view or approve leave requests.
- Employee unable to confirm leave status.