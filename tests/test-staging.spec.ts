import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0] + '_' + new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
  await page.goto('https://manage-staging.mistsys.com/signin.html');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('lzhang@juniper.net');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Embe1mpls');
  await page.getByRole('button', { name: 'Sign In', exact: true }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Portugal_Cloned' }).click();
  const page1 = await page1Promise;
  
  let page2: any;
  try {
    await test.step('Step 1: Navigate to WAN Edges', async () => {
      await page1.getByText('Organization').click();
      await page1.getByText('Inventory').click();
      await page1.getByRole('tab', { name: 'WAN Edges' }).click();
      await expect(page1.getByRole('tab', { name: 'WAN Edges' })).toBeVisible();
    });

    await test.step('Step 2: Run remote shell checks', async () => {
      await page1.getByText('csp-srx345-mist-01-z', { exact: true }).click();
      await page1.getByRole('link', { name: 'WAN Edge Insights' }).click();
      await page1.getByRole('listitem').filter({ hasText: 'WAN Edges' }).click();
      await page1.getByLabel('WAN Edges').getByText('WAN Edges').click();
      await page1.getByText('csp-srx345-mist-01-z', { exact: true }).click();
      await page1.getByRole('button', { name: 'Utilities' }).click();
      const page2Promise = page1.waitForEvent('popup');
      await page1.getByRole('menuitem', { name: 'Remote Shell' }).click();
      page2 = await page2Promise;
      const terminalInput = page2.getByRole('textbox', { name: 'Terminal input' });
      await expect(page2.getByText('mist@csp-srx345-mist-01-z>')).toBeVisible({ timeout: 10000 });
      await terminalInput.click();
      await terminalInput.pressSequentially('show security pki ca-certificate');
      await terminalInput.press('Enter');
      await page2.waitForTimeout(20000);
      await page2.screenshot({ path: `test-results/screenshots/remote-shell1-${timestamp}.png`, fullPage: true });
      await expect(page2.getByText('mist@csp-srx345-mist-01-z>', { exact: true })).toBeVisible({ timeout: 10000 });
      await terminalInput.click();
      await terminalInput.pressSequentially('show security pki local-certificate');
      await terminalInput.press('Enter');
      await page2.waitForTimeout(10000);
      await page2.screenshot({ path: `test-results/screenshots/remote-shell2-${timestamp}.png`, fullPage: true });
      await expect(page2.getByText('mist@csp-srx345-mist-01-z>', { exact: true })).toBeVisible({ timeout: 10000 });
      await terminalInput.click();
      await terminalInput.pressSequentially('show security flow session destination-port 6514');
      await terminalInput.press('Enter');
      await page2.waitForTimeout(10000);
      await page2.screenshot({ path: `test-results/screenshots/remote-shell3-${timestamp}.png`, fullPage: true });
      page2.close();
    });

    await test.step('Step 3: Verify Applications count', async () => {
      await page1.getByRole('link', { name: 'WAN Edge Insights' }).click();
      await expect(page1.getByText('Apps (All)')).toBeVisible();
      await expect(page1.locator('#app-body')).toMatchAriaSnapshot(`- text: /[1-9]\\d* Apps \\(All\\)/`);
    });

    await test.step('Step 4: Capture Application Path Insights', async () => {
      await page1.locator('div').filter({ hasText: /^Application Path Insights$/ }).scrollIntoViewIfNeeded();
      await expect(page1.locator('.css-1jagptf')).toBeVisible();
      await page1.getByText('Application Path InsightsPoliciesEDGE_IOTWIFI_LBO-PERMITData').screenshot({
        path: `test-results/screenshots/app-insights-${timestamp}.png`
      });
    });
  } catch (error) {
    console.error('Test error:', error);
     // Screenshot the error on page1 if it exists
    if (page1 && !page1.isClosed()) {
      await page1.screenshot({ path: `test-results/screenshots/error-page1-${timestamp}.png`, fullPage: true });
    }
    // Screenshot the error on page2 if it exists
    if (page2 && !page2.isClosed()) {
      await page2.screenshot({ path: `test-results/screenshots/error-page2-${timestamp}.png`, fullPage: true });
    }
    throw error;
  } finally {
    // Close all pages no matter what (pass or fail)
    if (page2 && !page2.isClosed()) {
      await page2.close();
    }
    if (page1 && !page1.isClosed()) {
      await page1.close();
    }
    if (page && !page.isClosed()) {
      await page.close();
    }
  }
});