const fs = require('fs');
const path = require('path');

const SAMPLE_PDF = path.join(__dirname, 'samples', 'sample.pdf');

async function login(page, email, password) {
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Log in' }).click();
}

async function logout(page) {
    await page.getByRole('button', { name: 'User menu' }).click();
    await page.getByRole('menuitem', { name: 'Log out' }).click();
}

//SEC Endorsement

//Company Admin Apply for SEC Endorsement
async function company_admin_apply_for_sec_endorsement(page, email, password, companyName) {
    console.log('<!--Company Admin Apply for SEC Endorsement-->');
    await login(page, email, password);
    await page.pause()

    await page.getByRole('link', { name: 'Request for Endorsement for' }).click();
    await page.getByRole('button', { name: 'I have these documents' }).click();
    await page.getByRole('button', { name: 'I am a new company' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();

    const uploadLabels = [
        'Upload Request letter signed',
        'Upload Articles of',
        'Upload By-Laws',
    ];
    page.on('filechooser', async (fileChooser) => {
        await fileChooser.setFiles(SAMPLE_PDF);
    });
    for (const label of uploadLabels) {
        const control = page.getByRole('button', { name: label });
        const tagName = await control.evaluate((el) => el.tagName);
        if (tagName === 'INPUT') {
            await control.setInputFiles(SAMPLE_PDF);
        } else {
            await control.click();
        }
        await page.waitForTimeout(1000); // Wait for the upload to complete
    }

    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Pay Now' }).click();
    await page.getByRole('link', { name: 'Back to Dashboard' }).click();
    await page.getByRole('link', { name: 'Applications' }).click();
    
    const referenceLocator = page.getByText(/LIC-\d{4}-\d+/).first();
    await referenceLocator.waitFor({ state: 'visible' });
    const referenceText = await referenceLocator.textContent();
    const applicationNumber = referenceText.match(/LIC-\d{4}-\d+/)[0];
    console.log('<!--Application Number-->', applicationNumber);

    await logout(page);
    return applicationNumber;
}

// Division Manager Assign Application to Action Officer
async function division_manager_assign_application_to_action_officer(page, email, password, referenceNumber) {
    console.log('<!--Division Manager Assign Application to Action Officer-->');
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assign application ' + referenceNumber }).click();
    await page.getByRole('radio', { name: 'AJ AO Jamaine Action Officer' }).click();
    await page.getByRole('button', { name: 'Assign 1 Application' }).click();
    await logout(page);
}

//Action Officer Review application and Requirements
async function action_officer_review_application_and_requirements(page, email, password, companyName, referenceNumber) {
    console.log('<!--Action Officer Review application and Requirements-->');
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Review' }).first().waitFor({ state: 'visible' });
    
    const buttons = await page.getByRole('button', { name: 'Review' }).count()
    await page.getByRole('button', { name: 'Review' }).first().click();
    for (let i = 0; i < 3; i++) {
        await page.getByRole('button', { name: 'Approve and Continue' }).waitFor({ state: 'visible' });
        await page.getByRole('button', { name: 'Approve and Continue' }).click();
    } 
    
    await page.getByRole('button', { name: 'Edit' }).first().click();
    await page.getByRole('textbox', { name: 'Body' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'Body' }).fill('sample');
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await page.getByRole('button', { name: 'Edit' }).nth(1).click();
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'Body' }).click();
    await page.getByRole('textbox', { name: 'Body' }).fill('Sample');
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await page.getByRole('button', { name: 'Sign Complete Staff Work' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await page.waitForTimeout(1000);
    await logout(page);
}

//Supervisor Approve the Review
async function supervisor_approve_the_review(page, email, password, companyName, referenceNumber) {
    console.log('<!--Supervisor Approve the Review-->');
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).click();
    await page.getByRole('button', { name: 'Sign Complete Staff Work' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await page.waitForTimeout(1000);
    await logout(page);
}

//Division Manager Approve the Review
async function division_manager_approve_the_review(page, email, password, companyName, referenceNumber) {
    console.log('<!--Division Manager Approve the Review-->');
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.waitForTimeout(500);
    await page.getByRole('cell', { name: companyName }).click();
    await page.getByRole('button', { name: 'Sign Complete Staff Work' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Approve' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await page.waitForTimeout(1000);
    await logout(page);
}

//Deputy Commissioner Approve the Review
async function deputy_commissioner_approve_the_review(page, email, password, companyName, referenceNumber) {
    console.log('<!--Deputy Commissioner Approve the Review-->');
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).click();
    await page.getByRole('button', { name: 'Sign Complete Staff Work' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Approve' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await page.waitForTimeout(1000);
    await logout(page);
}

//Insurance Commissioner Approve the Review
async function ic_commissioner_approve_the_review(page, email, password, companyName, referenceNumber) {
    console.log('<!--Insurance Commissioner Approve the Review-->');
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole('cell', { name: companyName }).click();
    await page.getByRole('button', { name: 'Sign Complete Staff Work' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Sign Letter of Approval' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Approve' }).click();
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByRole('button', { name: 'Done' }).click();

}

module.exports = {
    company_admin_apply_for_sec_endorsement,
    division_manager_assign_application_to_action_officer,
    supervisor_approve_the_review,
    division_manager_approve_the_review,
    deputy_commissioner_approve_the_review,
    ic_commissioner_approve_the_review,
    action_officer_review_application_and_requirements
}


