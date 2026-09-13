require('dotenv').config();

const {chromium} = require('playwright');
const {
    company_admin_apply_for_certificate_of_authority, 
    division_manager_assign_application_to_action_officer, 
    action_officer_review_application_and_requirements, 
    supervisor_approve_the_review, 
    company_pay_the_pre_licensing_fee, 
    supervisor_select_date_range_for_on_site_evaluation,
    company_admin_select_date_for_on_site_evaluation,
    supervisor_assign_evaluation_officer_and_submit_review, 
    approve_and_submit_to_deputy_commissioner, 
    approve_and_submit_to_ic_commissioner, 
    approve_the_pre_licensing 
} = require('../action_certificate_of_authority_pre-licensing');
const {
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
} = require('../action_certificate_of_authority_evaluation');
const {
    company_pay_the_licensing_fee,
    evaluation_officer_approve_the_application_licensing,
    supervisor_approve_the_evaluation_licensing,
    division_manager_approve_the_evaluation_licensing,
    ic_commissioner_approve_the_evaluation_licensing,
} = require('../action_certificate_of_authority_processing');


(async () => {
    const browser = await chromium.launch({headless: false, channel: 'msedge'});
    const page = await browser.newPage();
    //const applicationNumber = 'LIC-2026-0434';

    /** 
     * Certificate of Authority Pre-Licensing Workflow
     */
    console.log('<!--Certificate of Authority Pre-Licensing Workflow-->');
    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    const applicationNumber = await company_admin_apply_for_certificate_of_authority(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await division_manager_assign_application_to_action_officer(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await action_officer_review_application_and_requirements(page, process.env.ACC_ACTION_OFFICER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_approve_the_review(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME, applicationNumber);

    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    await company_pay_the_pre_licensing_fee(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD, applicationNumber);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_select_date_range_for_on_site_evaluation(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    await company_admin_select_date_for_on_site_evaluation(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD, applicationNumber);
    
    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_assign_evaluation_officer_and_submit_review(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await approve_and_submit_to_deputy_commissioner(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await approve_and_submit_to_ic_commissioner(page, process.env.ACC_DEPUTY_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await approve_the_pre_licensing(page, process.env.ACC_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    /** 
     * Certificate of Authority Evaluation - Approved Evaluation Path Workflow
     */
    console.log('<!--Certificate of Authority Pre-Licensing Workflow-->');
    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await evaluation_officer_approve_the_application(page, process.env.ACC_ACTION_OFFICER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_approve_the_evaluation(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await division_manager_approve_the_evaluation(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await deputy_commissioner_approve_the_evaluation(page, process.env.ACC_DEPUTY_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await ic_commissioner_approve_the_evaluation(page, process.env.ACC_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    /** 
     * Certificate of Authority Evaluation - Disapproved Evaluation Path Workflow
     */
    // console.log('<!--Certificate of Authority Pre-Licensing Workflow-->');
    
    // await page.goto(process.env.STAFF_ENDPOINT + '/login');
    // await evaluation_officer_disapprove_the_application(page, process.env.ACC_ACTION_OFFICER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    // await page.goto(process.env.STAFF_ENDPOINT + '/login');
    // await supervisor_approve_the_disapproved_evaluation(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    // await page.goto(process.env.STAFF_ENDPOINT + '/login');
    // await division_manager_approve_the_disapproved_evaluation(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    // await page.goto(process.env.STAFF_ENDPOINT + '/login');
    // await deputy_commissioner_approve_the_disapproved_evaluation(page, process.env.ACC_DEPUTY_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    // await page.goto(process.env.STAFF_ENDPOINT + '/login');
    // await ic_commissioner_approve_the_disapproved_evaluation(page, process.env.ACC_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    /** 
     * Certificate of Authority Processing
     */
    console.log('<!--Certificate of Authority Processing-->');
    await page.goto(process.env.CLIENT_ENDPOINT + '/login');
    await company_pay_the_licensing_fee(page, process.env.ACC_COMPANY_ADMIN_EMAIL, process.env.COMPANY_ADMIN_PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await evaluation_officer_approve_the_application_licensing(page, process.env.ACC_ACTION_OFFICER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await supervisor_approve_the_evaluation_licensing(page, process.env.ACC_SUPERVISOR_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await division_manager_approve_the_evaluation_licensing(page, process.env.ACC_DIVISION_MANAGER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

    await page.goto(process.env.STAFF_ENDPOINT + '/login');
    await ic_commissioner_approve_the_evaluation_licensing(page, process.env.ACC_COMMISSIONER_EMAIL, process.env.PASSWORD, process.env.COMPANY_NAME);

})();