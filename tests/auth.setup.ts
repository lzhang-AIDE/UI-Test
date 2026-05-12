import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('https://manage-staging.mistsys.com/signin.html');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('lzhang@juniper.net');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Embe1mpls');
  await page.getByRole('button', { name: 'Sign In', exact: true }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await page.waitForLoadState('networkidle');
  
  // Save authenticated state
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
