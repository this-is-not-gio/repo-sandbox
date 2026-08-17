const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    channel: 'msedge',
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://licensing-staff.dev.kora-erp.ai/login');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('jamaine.tuazon12+ao@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Asdf1234!@#$');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Applications', exact: true }).click();
  await page.getByRole('cell', { name: 'Final Run Through' }).first().click();
  await page.getByRole('button', { name: 'Review' }).first().click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.locator('.inline-flex.items-center.justify-center.whitespace-nowrap.ring-offset-background.transition-colors.focus-visible\\:outline-none.focus-visible\\:ring-2.focus-visible\\:ring-ring.focus-visible\\:ring-offset-2.disabled\\:pointer-events-none.disabled\\:opacity-50.border.hover\\:bg-accent').first().click();
  await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.locator('.inline-flex.items-center.justify-center.whitespace-nowrap.ring-offset-background.transition-colors.focus-visible\\:outline-none.focus-visible\\:ring-2.focus-visible\\:ring-ring.focus-visible\\:ring-offset-2.disabled\\:pointer-events-none.disabled\\:opacity-50.border.hover\\:bg-accent').first().click();
  await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByLabel('Document preview', { exact: true }).getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();
  await page.getByRole('button', { name: 'Approve and Continue' }).click();

  // ---------------------
  await context.close();
  await browser.close();
})();