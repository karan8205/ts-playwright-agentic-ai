# OrangeHRM Autonomous Playwright Test Plan

Application: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Authentication: Username `Admin`, password supplied through environment configuration.

Safety: Shared demo environment. All scenarios are read-only or validation-only. No employee, leave, claim, candidate, recruitment, time, maintenance, or Buzz records are created, changed, or deleted.

## TC-001 - Valid login
- Preconditions: User is signed out.
- Steps: Open login page, enter valid username/password, click Login.
- Expected: Dashboard URL loads and Dashboard heading is visible.
- Priority: Critical
- Test Type: Positive authentication

## TC-002 - Invalid username
- Preconditions: User is signed out.
- Steps: Enter a nonexistent username and valid password, click Login.
- Expected: Invalid credentials message is displayed and dashboard is not loaded.
- Priority: High
- Test Type: Negative authentication

## TC-003 - Invalid password
- Preconditions: User is signed out.
- Steps: Enter valid username and incorrect password, click Login.
- Expected: Invalid credentials message is displayed and dashboard is not loaded.
- Priority: High
- Test Type: Negative authentication

## TC-004 - Required login fields
- Preconditions: User is signed out.
- Steps: Leave username/password empty and click Login.
- Expected: Required validation appears for both fields.
- Priority: High
- Test Type: Mandatory field validation

## TC-005 - Forgot password navigation
- Preconditions: User is signed out.
- Steps: Click Forgot your password?, verify reset page.
- Expected: Reset Password page and Cancel button are visible.
- Priority: Medium
- Test Type: Navigation

## TC-006 - Dashboard widgets
- Preconditions: Valid login.
- Steps: Open Dashboard and inspect primary widgets.
- Expected: Dashboard heading, Time at Work, My Actions, Quick Launch, and Buzz Latest Posts are visible.
- Priority: High
- Test Type: Positive UI

## TC-007 - Sidepanel modules
- Preconditions: Valid login.
- Steps: Inspect sidepanel module links.
- Expected: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, and Buzz links are visible.
- Priority: High
- Test Type: Navigation

## TC-008 - Admin invalid username search
- Preconditions: Valid login.
- Steps: Open Admin, enter a nonexistent username, search.
- Expected: No Records Found is displayed or table remains empty.
- Priority: High
- Test Type: Search negative

## TC-009 - PIM invalid employee search
- Preconditions: Valid login.
- Steps: Open PIM Employee List, enter a nonexistent employee name, search.
- Expected: No Records Found is displayed or table remains empty.
- Priority: High
- Test Type: Search negative

## TC-010 - Leave invalid employee filter
- Preconditions: Valid login.
- Steps: Open Leave List, enter a nonexistent employee name, search.
- Expected: No Records Found is displayed or table remains empty.
- Priority: High
- Test Type: Search negative

## TC-011 - Time invalid employee timesheet
- Preconditions: Valid login.
- Steps: Open Time Employee Timesheets, enter a nonexistent employee name, view.
- Expected: Invalid/No Records validation is displayed and no unrelated timesheet opens.
- Priority: High
- Test Type: Search negative

## TC-012 - Recruitment invalid candidate search
- Preconditions: Valid login.
- Steps: Open Recruitment Candidates, enter a nonexistent candidate name, search.
- Expected: No Records Found is displayed or table remains empty.
- Priority: High
- Test Type: Search negative

## TC-013 - Directory invalid employee search
- Preconditions: Valid login.
- Steps: Open Directory, enter a nonexistent employee name, search.
- Expected: No Records Found or empty result message is displayed.
- Priority: Medium
- Test Type: Search negative

## TC-014 - Performance invalid employee review search
- Preconditions: Valid login.
- Steps: Open Performance Manage Reviews, enter a nonexistent employee name, search.
- Expected: No Records Found is displayed or table remains empty.
- Priority: High
- Test Type: Search negative

## TC-015 - My Info personal details
- Preconditions: Valid login.
- Steps: Open My Info and inspect Personal Details.
- Expected: Personal Details heading and employee name fields are visible.
- Priority: High
- Test Type: Positive navigation

## TC-016 - Claim required field validation
- Preconditions: Valid login.
- Steps: Open Claim Assign Claim, leave required fields empty, submit.
- Expected: Required validation appears for employee and event fields.
- Priority: High
- Test Type: Mandatory field validation

## TC-017 - Maintenance password prompt
- Preconditions: Valid login.
- Steps: Open Maintenance and inspect Purge Employee.
- Expected: Administrator Password prompt and Confirm button are visible.
- Priority: High
- Test Type: Security navigation

## TC-018 - Buzz latest posts
- Preconditions: Valid login.
- Steps: Open Buzz and inspect posts area.
- Expected: Buzz heading and post content area are visible.
- Priority: Medium
- Test Type: Positive UI

## TC-019 - Sidepanel search filter
- Preconditions: Valid login.
- Steps: Enter `PIM` in sidepanel Search and inspect matching module.
- Expected: PIM link remains visible and unrelated module links are filtered.
- Priority: Medium
- Test Type: Search/filter

## TC-020 - Logout
- Preconditions: Valid login.
- Steps: Open profile menu and click Logout.
- Expected: Login page is displayed and login button is visible.
- Priority: Critical
- Test Type: Authentication navigation
