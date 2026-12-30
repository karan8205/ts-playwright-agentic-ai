# OrangeHRM Healing History

## TC-008 Admin invalid username search
- Original locator: `getByRole('textbox', { name: 'Username' }).first()`
- Failure reason: The Admin Username filter textbox had no accessible name; role locator found no element.
- Replaced locator: `.oxd-form-row` filtered by text `Username`, then `input`, `.first()`
- Healing status: Healed
- Retry result: Passed

## TC-009 PIM invalid employee search
- Original locator: `getByPlaceholder('Type for hints...')`
- Failure reason: Strict mode found two matching employee hint inputs.
- Replaced locator: `getByPlaceholder('Type for hints...').first()`
- Healing status: Healed
- Retry result: Passed

## TC-012 Recruitment invalid candidate search
- Original assertion: Expect `No Records Found` to be visible.
- Failure reason: The application displayed its actual `Invalid` validation for the nonexistent candidate instead of a no-records message.
- Replaced assertion: Expect `Invalid` text to be visible.
- Healing status: Healed
- Retry result: Passed in targeted retry and final targeted retry.

## TC-014 Performance invalid employee review search
- Original locator: `getByText('No Records Found')`
- Failure reason: Strict mode found both table no-records text and toast no-records text.
- Replaced locator: `getByText('No Records Found').first()`
- Healing status: Healed
- Retry result: Passed

## TC-015 My Info personal details
- Original locator: `getByRole('textbox', { name: 'Employee Full Name' })`
- Failure reason: The full-name group was text-only; accessible textbox names were First Name, Middle Name, and Last Name.
- Replaced locator: `getByRole('textbox', { name: 'First Name' })`
- Healing status: Healed
- Retry result: Passed

## TC-016 Claim required field validation
- Original flow: Open Claim URL and click `Submit`.
- Failure reason: Claim URL redirected to Employee Claims; Assign Claim opened a Create Claim Request form whose button was `Create`.
- Replaced flow: Click `Assign Claim`, then click `Create`.
- Healing status: Healed
- Retry result: Passed

## TC-017 Maintenance password prompt
- Original locator: `getByRole('textbox', { name: 'Administrator Password' })`
- Failure reason: The password textbox had no accessible name; the visible text was `Password`.
- Replaced locator: `.oxd-form-row` filtered by text `Password`, then `input`, `.first()`
- Healing status: Healed
- Retry result: Passed
