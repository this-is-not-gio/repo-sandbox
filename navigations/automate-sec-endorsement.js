require('dotenv').config();

const {chromium} = require('playwright');

const {
    company_admin_apply_for_sec_endorsement,
    division_manager_assign_application_to_action_officer,
    action_officer_review_application_and_requirements,
    supervisor_approve_the_review,
    division_manager_approve_the_review,
    deputy_commissioner_approve_the_review,
    ic_commissioner_approve_the_review
} = require('../action-sec-endorsement.js');

(async () => {
    const browser = await chromium.launch({headless: false, channel: 'msedge'});
    const page = await browser.newPage();

    //SEC Endorsement Workflow
    console.log('<!--SEC Endorsement Workflow-->');
    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    const referenceNumber = await company_admin_apply_for_sec_endorsement(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD, process.env.COMPANY_NAME);
    console.log('<!--Reference Number-->', referenceNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await division_manager_assign_application_to_action_officer(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, referenceNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await action_officer_review_application_and_requirements(page, process.env.ACC_ACTION_OFFICER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, referenceNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_approve_the_review(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, referenceNumber);
    
    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await division_manager_approve_the_review(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, referenceNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await deputy_commissioner_approve_the_review(page, process.env.ACC_DEPUTY_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, referenceNumber); 

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await ic_commissioner_approve_the_review(page, process.env.ACC_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, referenceNumber);
})();