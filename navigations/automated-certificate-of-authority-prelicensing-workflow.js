require('dotenv').config();

const {chromium} = require('playwright');
const {login, logout, company_admin_apply_for_certificate_of_authority, division_manager_assign_application_to_action_officer, action_officer_review_application_and_requirements, supervisor_approve_the_review, company_admin_pay_and_select_date, supervisor_assign_evaluation_officer_and_submit_review, approve_and_submit_to_deputy_commissioner, approve_and_submit_to_ic_commissioner, approve_the_pre_licensing} = require('../action');

(async () => {
    const browser = await chromium.launch({headless: false, channel: 'msedge'});
    const page = await browser.newPage();

    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    const applicationNumber = await company_admin_apply_for_certificate_of_authority(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await division_manager_assign_application_to_action_officer(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await action_officer_review_application_and_requirements(page, process.env.ACC_ACTION_OFFICER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_approve_the_review(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    await company_admin_pay_and_select_date(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_assign_evaluation_officer_and_submit_review(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await approve_and_submit_to_deputy_commissioner(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await approve_and_submit_to_ic_commissioner(page, process.env.ACC_DEPUTY_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await approve_the_pre_licensing(page, process.env.ACC_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

})();