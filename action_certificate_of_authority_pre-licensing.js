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


// Certification of Authority - Pre Licensing Automation 

// Company Admin Apply for Certificate of Authority
async function company_admin_apply_for_certificate_of_authority(page, companyEmail, companyPassword) {
    
    console.log('<!--Company Admin Applies for Certificate of Authority-->');
    
    const sampleDir = path.join(__dirname, 'samples');
    const genericFile = path.join(sampleDir, 'sample.pdf');
    const businessPlanFile = path.join(sampleDir, '09_Business_Plan_Actuary_Signed.pdf');
    const waiverFile = path.join(sampleDir, '10_Waiver_Bank_Secrecy_Law.pdf');
    const files = fs.readdirSync(sampleDir)
        .filter(f => f !== 'sample.pdf')
        .sort();

    //Login
    await login(page, companyEmail, companyPassword);
    // Navigate to Applications
    await page.getByRole('link', { name: 'Applications' }).click();
    console.log('Delete existing applications if any before creating a new one');
    await page.pause();
    await page.getByRole('link', { name: 'New Application' }).click();
    await page.getByRole('button', { name: 'Certificate of Authority —' }).click();
    await page.getByRole('link', { name: 'I have these documents' }).click();

    await page.getByRole('button', { name: 'Upload' }).first().waitFor({ state: 'visible' });

    //Upload Documents
    let fileIndex = 0;
    const nextFile = () => {
        if (fileIndex >= files.length) {
            throw new Error(`Ran out of sample files (needed more than ${files.length})`);
        }
        return path.join(sampleDir, files[fileIndex++]);
    };

    for (let docIndex = 0; docIndex < 7; docIndex++) {
        const file = nextFile();
        page.once('filechooser', async (fileChooser) => {
            await fileChooser.setFiles(file);
        });

        await page.getByRole('button', { name: 'Upload' }).nth(docIndex).click();
        await page.waitForTimeout(500);
        await page.getByRole('button', { name: 'Attach' }).click();
        await page.getByRole('button', { name: 'Choose File' }).setInputFiles(file);
        await page.waitForTimeout(500); // Wait for the upload to complete before proceeding
    }

    await page.locator('div').filter({ hasText: /^List of IncorporatorsPDF formatMax 5mb per file0\/1 Filled$/ }).first().click()
    await page.getByRole('spinbutton').fill('1')
    //await page.getByRole('button', { name: 'Upload', description: 'ITR (Last 3 Years) is required' }).first().click()
    await page.locator('input[type="file"]').first().setInputFiles(genericFile);
    //await page.getByRole('button', { name: 'Upload', description: 'NBI Clearance is required' }).first().click();
    await page.locator('input[type="file"]').first().setInputFiles(genericFile);

    await page.getByRole('button', { name: 'List of Officers PDF format' }).click();
    await page.getByRole('button', { name: 'Select from list' }).click();
    await page.getByRole('menuitem', { name: process.env.COMPANY_INCORPORATOR }).click();
    //await page.getByRole('button', { name: 'Upload', description: 'CV is required' }).click();
    await page.locator('input[type="file"]').first().setInputFiles(genericFile);
    //await page.getByRole('button', { name: 'Upload', description: 'ITR (Last 3 Years) is required' }).first().click()
    await page.locator('input[type="file"]').first().setInputFiles(genericFile);
    //await page.getByRole('button', { name: 'Upload', description: 'NBI Clearance is required' }).first().click();
    await page.locator('input[type="file"]').first().setInputFiles(genericFile);

    await page.getByRole('button', { name: 'Fill in and Upload' }).first().click();
    await page.getByRole('textbox', { name: 'Enter summary of your Target' }).click();
    await page.getByRole('textbox', { name: 'Enter summary of your Target' }).fill('The company\'s target market consists of micro, small, and medium enterprises (MSMEs), as well as salaried individuals and self-employed professionals, within Metro Manila and adjacent provinces who have limited access to traditional bank financing. The target segment is estimated at approximately 45,000 prospective borrowers within the initial service area, characterized by a need for short- to medium-term working capital or personal credit facilities.');
    await page.getByRole('textbox', { name: 'Enter summary of your Expected Premiums' }).click();
    await page.getByRole('textbox', { name: 'Enter summary of your Expected Premiums' }).fill('The company projects an initial business volume of approximately PHP 50,000,000.00 in total transactions/portfolio value during Year 1 of operations, scaling to approximately PHP 95,000,000.00 in Year 2 and PHP 160,000,000.00 in Year 3, driven by planned branch expansion, digital channel adoption, and increased market penetration within the target segment.');
    await page.getByRole('textbox', { name: 'Enter summary of your Expected Business Volume' }).click();
    await page.getByRole('textbox', { name: 'Enter summary of your Expected Business Volume' }).fill('The company projects an initial business volume of approximately PHP 50,000,000.00 in total transactions/portfolio value during Year 1 of operations, scaling to approximately PHP 95,000,000.00 in Year 2 and PHP 160,000,000.00 in Year 3, driven by planned branch expansion, digital channel adoption, and increased market penetration within the target segment.ear 1: Portfolio/Volume – PHP 50,000,000.00; Gross Revenue – PHP 9,500,000.00; Net Income – PHP 1,200,000.00\n\nYear 2: Portfolio/Volume – PHP 95,000,000.00; Gross Revenue – PHP 18,000,000.00; Net Income – PHP 4,300,000.00\n\nYear 3: Portfolio/Volume – PHP 160,000,000.00; Gross Revenue – PHP 30,500,000.00; Net Income – PHP 9,800,000.00');
    await page.getByRole('textbox', { name: 'Enter summary of your Three' }).click();
    await page.getByRole('textbox', { name: 'Enter summary of your Three' }).fill('ear 1: Portfolio/Volume – PHP 50,000,000.00; Gross Revenue – PHP 9,500,000.00; Net Income – PHP 1,200,000.00\n\nYear 2: Portfolio/Volume – PHP 95,000,000.00; Gross Revenue – PHP 18,000,000.00; Net Income – PHP 4,300,000.00\n\nYear 3: Portfolio/Volume – PHP 160,000,000.00; Gross Revenue – PHP 30,500,000.00; Net Income – PHP 9,800,000.00');
    await page.getByRole('button', { name: 'Save and Close' }).click();

    await page.getByRole('button', { name: 'Upload', exact: true }).first().click();
    await page.getByRole('button', { name: 'Upload file drop zone' }).click();
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(businessPlanFile);
    await page.getByRole('button', { name: 'Upload', exact: true }).first().click();
    await page.getByRole('button', { name: 'Upload file drop zone' }).click();
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(waiverFile);

    await page.getByRole('button', { name: 'Continue' }).first().click();
    await page.getByRole('button', { name: 'Submit for review' }).first().click();

    const referenceLocator = page.getByText(/LIC-\d{4}-\d+/).first();
    await referenceLocator.waitFor({ state: 'visible' });
    const referenceText = await referenceLocator.textContent();
    const applicationNumber = referenceText.match(/LIC-\d{4}-\d+/)[0];

    //await page.pause();
    await logout(page);

    return applicationNumber;
}

//Division Manager Assign Application to Action Officer
async function division_manager_assign_application_to_action_officer(page, dmEmail, dmPassword, referenceNumber) {
    console.log('<!--Division Manager Assigns Application to Action Officer-->');
    //Login
    await login(page, dmEmail, dmPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assign application ' + referenceNumber }).click();
    await page.getByRole('radio', { name: 'AJ AO Jamaine Action Officer' }).click();
    await page.getByRole('button', { name: 'Assign 1 Application' }).click();
    
    //await page.pause();
    await logout(page);
}

// Action Officer Review Application
async function action_officer_review_application_and_requirements(page, aoEmail, aoPassword, companyName,) {
    console.log('<!--Action Officer Reviews Application and Requirements-->');
    //Login
    await login(page, aoEmail, aoPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).first().click();

    await page.getByRole('button', { name: 'Review' }).first().waitFor({ state: 'visible' });
    const buttons = await page.getByRole('button', { name: 'Review' }).count()
    
    await page.getByRole('button', { name: 'Review' }).first().click();
    for (let i = 0; i < 7; i++) {
        await page.getByRole('button', { name: 'Approve and Continue' }).waitFor({ state: 'visible' });
        await page.getByRole('button', { name: 'Approve and Continue' }).click();
    } 
    await page.waitForTimeout(3000);
    await page.locator('.inline-flex.items-center.justify-center.whitespace-nowrap.ring-offset-background.transition-colors.focus-visible\\:outline-none.focus-visible\\:ring-2.focus-visible\\:ring-ring.focus-visible\\:ring-offset-2.disabled\\:pointer-events-none.disabled\\:opacity-50.border.hover\\:bg-accent').first().click();
    await page.locator('iframe[title="sample.pdf"]').waitFor({ state: 'visible' });
    await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
    await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('heading', { name: 'List of Incorporators' }).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: 'Approve and Continue' }).click();
    await page.waitForTimeout(3000);
    await page.locator('.inline-flex.items-center.justify-center.whitespace-nowrap.ring-offset-background.transition-colors.focus-visible\\:outline-none.focus-visible\\:ring-2.focus-visible\\:ring-ring.focus-visible\\:ring-offset-2.disabled\\:pointer-events-none.disabled\\:opacity-50.border.hover\\:bg-accent').first().click();
    await page.locator('iframe[title="sample.pdf"]').waitFor({ state: 'visible' });
    await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
    await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
    await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Approve and Continue' }).click();
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Approve and Continue' }).click();
    await page.getByRole('button', { name: 'Approve and Continue' }).click();
    await page.getByRole('button', { name: 'Approve and Continue' }).click();  
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Submit for Review' }).first().click();
    
    await logout(page);
    //await page.pause();
    
}

//Supervisor Approve Application
async function supervisor_approve_the_review(page, spEmail, spPassword, companyName, referenceNumber){
    console.log('<!--Supervisor Approves the Review-->');
    await login(page, spEmail, spPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Enable Payment' }).click();
    await page.getByLabel('Approve Documents and Enable').getByRole('button', { name: 'Enable Payment' }).click();
    await page.getByRole('button', { name: 'Ok' }).click();
    
    await logout(page);
    //await page.pause();
}

//Company Admin Pays the pre-licensing fee and select a date for the pre-licensing evaluation
async function company_pay_the_pre_licensing_fee(page, clientEmail, clientPassword, referenceNumber){
    console.log('<!--Company Admin Pays the Pre Licensing Fee-->');
    await login(page, clientEmail, clientPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: referenceNumber }).click();
    await page.getByRole('button', { name: 'Proceed to Payment Request' }).click();
    console.log('Company Admin Pays the Pre Licensing Fee, Please Check the Payment Request and Approve it, Please refresh the page after');
    await page.pause();

    await logout(page);
    //await page.pause();
}

//Supervisor Select Date Range for On-Site Evaluation
async function supervisor_select_date_range_for_on_site_evaluation(page, spEmail, spPassword, companyName){
    console.log('<!--Supervisor Select Date Range for On-Site Evaluation-->');
    await login(page, spEmail, spPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Next Week (Mon-Fri)' }).click();
    await page.getByRole('button', { name: 'Submit Date Range to Client' }).click();
    await page.getByRole('button', { name: 'Confirm Selected Schedule' }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    await logout(page);
    //await page.pause();
}

//Company Admin Select Date for On-Site Evaluation
async function company_admin_select_date_for_on_site_evaluation(page, clientEmail, clientPassword, referenceNumber){
    console.log('<!--Company Admin Selects Date for On-Site Evaluation-->');
    await login(page, clientEmail, clientPassword);
    await page.getByRole('link', { name: 'Applications' }).click();
    await page.getByRole('cell', { name: referenceNumber }).click();  
    await page.getByRole('button', { name: 'Set Schedule' }).click();
    console.log('Company Admin Selects Date for On-Site Evaluation, Please Check the Schedule and Confirm it');
    await page.pause();
    await page.getByRole('button', { name: 'Confirm schedule' }).click();
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    
    await logout(page);
    //await page.pause();
}

//Supervisor Assign Evaluation Officer and submit thier review to Division Manager
async function supervisor_assign_evaluation_officer_and_submit_review(page, spEmail, spPassword, companyName){
    console.log('<!--Supervisor Assigns Evaluation Officer and Submit Review-->');
    await login(page, spEmail, spPassword);

    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Assign' }).click();
    console.log('Supervisor Assigns Action Officer and Supervisor for the On-Site Evaluation, Please Check the Assignments and Submit it');
    await page.getByRole('checkbox', { name: 'AJ AO Jamaine Action Officer' }).click();
    await page.getByRole('checkbox', { name: 'JS Jamaine Sueprvisor' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    
    //await page.pause();
    await logout(page);

}

//Division Manager Approve Application and Submit review to Deputy Commissioner
async function approve_and_submit_to_deputy_commissioner(page, dmEmail, dmPassword, companyName){
    console.log('<!--Division Manager Approves the Review and Submit to Deputy Commissioner-->');
    await login(page, dmEmail, dmPassword);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.waitForTimeout(500);
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    //await page.pause();
    await logout(page);
}

//Deputy Commissioner Approve Application and Submit review to IC Commissioner
async function approve_and_submit_to_ic_commissioner(page, dcEmail, dcPassword, companyName){
    console.log('<!--Deputy Commissioner Approves the Review and Submit to IC Commissioner-->');
    await login(page, dcEmail, dcPassword);

    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Submit for Review' }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    //await page.pause();
    await logout(page);
}

//IC Commissioner Approve Application and Complete the Pre Licensing Process
async function approve_the_pre_licensing(page, icEmail, icPassword, companyName){
    console.log('<!--IC Commissioner Approves the Pre Licensing-->');
    await login(page, icEmail, icPassword); 
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('cell', { name: companyName }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Add E-Signature' }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(2).click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Approve' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await page.pause();
}


module.exports = { 
    login, 
    logout,  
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
};
