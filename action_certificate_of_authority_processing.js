// await page.goto(
//   "https://licensing-client.dev.kora-erp.ai/login?next=%2Fdashboard",
// );
// await page.getByRole("textbox", { name: "Email" }).click();
// await page
//   .getByRole("textbox", { name: "Email" })
//   .fill("gio.talingdan+testuser11@whitecloak.com");
// await page.getByRole("textbox", { name: "Password" }).click();
// await page.getByRole("textbox", { name: "Password" }).fill("Qwerty21Qwerty@1");
// await page.getByRole("button", { name: "Log in" }).click();
// await page.getByText("EmailPasswordKeep me signed").click();
// await page.getByRole("textbox", { name: "Password" }).fill("Qwerty@1Qwerty@1");
// await page.getByRole("button", { name: "Log in" }).click();
// await page.getByRole("link", { name: "Evaluation Outcome Ongoing" }).click();

const fs = require("fs");
const path = require("path");

async function login(page, email, password) {
    await page.getByRole("textbox", { name: "Email" }).click();
    await page.getByRole("textbox", { name: "Email" }).fill(email);
    await page.getByRole("textbox", { name: "Password" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill(password);
    await page.getByRole("button", { name: "Log in" }).click();
}

async function logout(page) {
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Log out" }).click();
}

// Certification of Authority - Processing

//Company Pay for Licensing Fee
async function company_pay_the_licensing_fee(page, email, password) {
    console.log("<!--Company Pay for Licensing Fee-->");
    await login(page, email, password);
    await page.getByRole("link", { name: "Applications" }).click();
    await page
        .getByRole("cell", { name: "Application for Issuance of" })
        .click();
    await page.getByRole("button", { name: "Proceed to Payment" }).click();
    await page
        .getByRole("button", { name: "Proceed to Payment Request" })
        .click();
    console.log("Please proceed and pay the licensing fee through email");

    await logout(page);
}

//Evaluation Officer Approve the Application
async function evaluation_officer_approve_the_application_licensing(
    page,
    email,
    password,
    companyName,
) {
    console.log("<!--Evaluation Officer Approve the Application-->");
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole("cell", { name: companyName }).click();
    await page.getByRole("button", { name: "Add E-Signature" }).click();
    await page.getByRole("button", { name: "Add E-Signature" }).nth(1).click();
    await page.getByRole("button", { name: "Edit" }).nth(1).click();
    await page.waitForTimeout(2000);
    await page.getByRole("textbox", { name: "Body" }).click();
    await page.getByRole("textbox", { name: "Body" }).fill("Sample");
    await page.getByRole("button", { name: "Save Changes" }).click();
    await page.getByRole("button", { name: "Submit for Review" }).click();
    await page.getByRole("button", { name: "Done" }).click();

    await logout(page);
}

//Supervisor Approve the Evaluation
async function supervisor_approve_the_evaluation_licensing(
    page,
    email,
    password,
    companyName,
) {
    console.log("<!--Supervisor Approve the Evaluation-->");
    await login(page, email, password);
   await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole("cell", { name: companyName }).click();
    await page.getByRole("button", { name: "Add E-Signature" }).click();
    await page.getByRole("button", { name: "Add E-Signature" }).nth(1).click();
    await page.getByRole("button", { name: "Submit for Review" }).click();
    await page.getByRole("button", { name: "Done" }).click();

    await logout(page);
}

//Division Manager Approve the Evaluation
async function division_manager_approve_the_evaluation_licensing(
    page,
    email,
    password,
    companyName,
) {
    console.log("<!--Division Manager Approve the Evaluation-->");
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole("button", { name: "Assigned to Me" }).click();
    await page.getByRole("cell", { name: companyName }).click();
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Add E-Signature' }).first().click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(2).click();
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Add E-Signature' }).click();
    await page.getByRole('button', { name: 'Add E-Signature' }).nth(1).click();
    await page.getByRole('button', { name: 'Forward to Insurance' }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    
    await logout(page);
}

//Insurance Commissioner Approve the Evaluation
async function ic_commissioner_approve_the_evaluation_licensing(
    page,
    email,
    password,
    companyName,
) {
    console.log("<!--Insurance Commissioner Approve the Evaluation-->");
    await login(page, email, password);
    await page.getByRole('link', { name: 'Applications' }).first().waitFor({ state: 'visible' });
    await page.getByRole('link', { name: 'Applications' }).first().click();
    await page.getByRole('button', { name: 'Assigned to Me' }).click();
    await page.getByRole("cell", { name: companyName }).click();
    await page.getByRole("button", { name: "Add E-Signature" }).click();
    await page.getByRole("button", { name: "Add E-Signature" }).nth(1).click();
    await page.getByRole("button", { name: "Approve" }).click();

    await page.pause();
    await logout(page);
}

module.exports = {
    company_pay_the_licensing_fee,
    evaluation_officer_approve_the_application_licensing,
    supervisor_approve_the_evaluation_licensing,
    division_manager_approve_the_evaluation_licensing,
    ic_commissioner_approve_the_evaluation_licensing,
};

