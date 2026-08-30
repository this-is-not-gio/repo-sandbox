const fs = require('fs');
const path = require('path');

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

// Certification of Authority - evaluation workflow 

//Evaluation Officer (AO) Approve the application
async function evaluation_officer_approve_the_application(page, evaluationOfficerEmail, evaluationOfficerPassword, companyName) {
    console.log('<!--Evaluation Officer Approves the Application-->');
    
    await login(page, evaluationOfficerEmail, evaluationOfficerPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('radio', { name: 'Approve Application Create' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await logout(page);

}

//Supervisor Approve the Evaluation
async function supervisor_approve_the_evaluation(page, supervisorEmail, supervisorPassword, companyName) {
    console.log('<!--Supervisor Approves the Evaluation-->');
    await login(page, supervisorEmail, supervisorPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await logout(page);

}

//Division Manager Approve the Evaluation
async function division_manager_approve_the_evaluation(page, divisionManagerEmail, divisionManagerPassword, companyName) {
    console.log('<!--Division Manager Approves the Evaluation-->');
    await login(page, divisionManagerEmail, divisionManagerPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await logout(page);
}

//Deputy Commissioner Approve the Evaluation
async function deputy_commissioner_approve_the_evaluation(page, deputyCommissionerEmail, deputyCommissionerPassword, companyName) {
    console.log('<!--Deputy Commissioner Approves the Evaluation-->');
    await login(page, deputyCommissionerEmail, deputyCommissionerPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();
}

//IC Commissioner Approve the Evaluation
async function ic_commissioner_approve_the_evaluation(page, icCommissionerEmail, icCommissionerPassword, companyName) {
    console.log('<!--IC Commissioner Approves the Evaluation-->');
    await login(page, icCommissionerEmail, icCommissionerPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Approve' }).click();

    await page.pause()
}


module.exports = {
    evaluation_officer_approve_the_application,
    supervisor_approve_the_evaluation,
    division_manager_approve_the_evaluation,
    deputy_commissioner_approve_the_evaluation,
    ic_commissioner_approve_the_evaluation
}