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

// Certification of Authority - evaluation workflow - Approve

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

// Certification of Authority - evaluation workflow - Dissapprove

//Evaluation Officer (AO) Disapprove the application
async function evaluation_officer_disapprove_the_application(page, evaluationOfficerEmail, evaluationOfficerPassword, companyName) {
    console.log('<!--Evaluation Officer Disapproves the Application-->');
    await login(page, evaluationOfficerEmail, evaluationOfficerPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole('cell', { name: companyName }).first().click();
    //await page.pause();

    await page.getByRole('radio', { name: 'Reject and Create Denial' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Edit' }).first().click();
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await page.getByRole('button', { name: 'Edit' }).nth(1).click();
    await page.waitForTimeout(1000); // Wait for 1 second to ensure the modal is fully loaded
    await page.getByRole('textbox', { name: 'Body' }).click();
    await page.getByRole('textbox', { name: 'Body' }).fill('This refers to your application for a Certificate of Authority dated [date of application], filed with this [Office/Commission/Agency] for [state purpose, e.g., "authority to transact business as a foreign corporation"]. After a thorough review and evaluation of the application and its supporting documents, we regret to inform you that your application is hereby denied on the ground(s) of [state specific ground(s) for denial, e.g., failure to comply with documentary requirements, insufficient proof of capitalization, or other deficiency], pursuant to [cite relevant law, rule, or regulation]. Should you wish to address the noted deficiencies, you may file a new application together with the complete requirements within [X days/period]; alternatively, should you disagree with this decision, you may file a motion for reconsideration or an appeal within [X days] from receipt of this notice, in accordance with [applicable rules/procedure]. Should you have any questions regarding this matter, please do not hesitate to contact this office at [contact information].');
    await page.getByRole('textbox', { name: 'Date' }).click();
    await page.getByRole('textbox', { name: 'Date' }).fill(new Date().toLocaleDateString('en-US'));
    await page.getByRole('textbox', { name: 'Recipient' }).click();
    await page.getByRole('textbox', { name: 'Recipient' }).fill(`To: ${companyName}`);
    await page.getByRole('textbox', { name: 'Subject' }).click();
    await page.getByRole('textbox', { name: 'Subject' }).fill(`You Evaluation Application for Certificate of Authority has been Disapproved, ${companyName}`);
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    
    await logout(page);
    // await page.pause()
}

//Supervisor Approve the Dissapprove evaluation
async function supervisor_approve_the_disapproved_evaluation(page, supervisorEmail, supervisorPassword, companyName) {
    console.log('<!--Supervisor Approves the Disapproved Evaluation-->');
    await login(page, supervisorEmail, supervisorPassword);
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

//Division Manager Approve the Dissapprove evaluation
async function division_manager_approve_the_disapproved_evaluation(page, divisionManagerEmail, divisionManagerPassword, companyName) {
    console.log('<!--Division Manager Approves the Disapproved Evaluation-->');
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
//Deputy Commissioner Approve the Dissapprove evaluation
async function deputy_commissioner_approve_the_disapproved_evaluation(page, deputyCommissionerEmail, deputyCommissionerPassword, companyName) {
    console.log('<!--Deputy Commissioner Approves the Disapproved Evaluation-->');
    await login(page, deputyCommissionerEmail, deputyCommissionerPassword);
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
//IC Commissioner Approve the Dissapprove evaluation
async function ic_commissioner_approve_the_disapproved_evaluation(page, icCommissionerEmail, icCommissionerPassword, companyName) {
    console.log('<!--IC Commissioner Approves the Disapproved Evaluation-->');
    await login(page, icCommissionerEmail, icCommissionerPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(2).click();
    await page.waitForTimeout(1000); // Wait for 1 second to ensure the modal is fully loaded
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Approve' }).click();
}



module.exports = {
    evaluation_officer_approve_the_application,
    supervisor_approve_the_evaluation,
    division_manager_approve_the_evaluation,
    deputy_commissioner_approve_the_evaluation,
    ic_commissioner_approve_the_evaluation,
    evaluation_officer_disapprove_the_application,
    supervisor_approve_the_disapproved_evaluation,
    division_manager_approve_the_disapproved_evaluation,
    deputy_commissioner_approve_the_disapproved_evaluation,
    ic_commissioner_approve_the_disapproved_evaluation
}