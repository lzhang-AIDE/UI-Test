import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://manage.us.mist-federal.com/signin.html#!signin');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('lzhang@juniper.net');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Embe1mpls');
  await page.getByRole('button', { name: 'Sign In' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: '[MIST CSQA] WA-SVL' }).click();
  const page1 = await page1Promise;
  await page1.getByText('Organization').click();
  await page1.getByText('Inventory').click();
  await page1.getByRole('tab', { name: 'WAN Edges' }).click();
  // await page1.getByRole('button', { name: 'Claim WAN Edges' }).click();
  // await page1.getByText('Enter WAN Edge claim codes or Activation codesAdd').click();
  // await page1.getByRole('textbox').first().click();
  // await page1.getByRole('textbox').first().press('ControlOrMeta+v');
  // await page1.getByRole('textbox').first().fill('MK5WAJEZNB3BT6A');
  // await page1.getByRole('button', { name: 'Add' }).click();
  //await page1.locator('div').filter({ hasText: /^SRX15$/ }).first().click();
  //await page1.getByRole('textbox', { name: 'Search by Site Name or Site' }).fill('fz');
  // await page1.getByText('Fz-Spk-SRX1500-02-single', { exact: true }).click();
  // await page1.getByText('Generate names for WAN Edges').click();
  // await page1.getByRole('textbox').nth(1).click();
  // await page1.getByRole('textbox').nth(1).fill('SRX1500-02');
  // await page1.getByRole('button', { name: 'Claim', exact: true }).click();
  // await expect(page1.getByLabel('Claim WAN Edges and Activate')).toMatchAriaSnapshot(`
  //   - paragraph:
  //     - text: Progress
  //     - button "Download Progress to CSV":
  //       - img
  //   - text: 1 WAN Edge claimed. 0 WAN Edges duplicated. 0 WAN Edges failed. 1 WAN Edge assigned. 1 WAN Edge renamed. Done WAN Edge Claim Results
  //   - table:
  //     - rowgroup:
  //       - row "Claim Code WAN Edges Mac Claim Status Error Reason Site Assignment Name":
  //         - columnheader "Claim Code"
  //         - columnheader "WAN Edges Mac"
  //         - columnheader "Claim Status"
  //         - columnheader "Error Reason"
  //         - columnheader "Site Assignment"
  //         - columnheader "Name"
  //     - rowgroup:
  //       - row "Claim Code WAN Edges Mac Claim Status Error Reason Site Assignment Name":
  //         - cell "Claim Code": MK5WAJEZNB3BT6A
  //         - cell "WAN Edges Mac": /\\d+:7f:f8:\\d+:\\d+:\\d+/
  //         - cell "Claim Status"
  //         - cell "Error Reason"
  //         - cell "Site Assignment": /Fz-Spk-SRX1500-\\d+-single/
  //         - cell "Name": /SRX1500-\\d+/
  //   - button "Close"
  //   `);
  // await page1.getByRole('button').filter({ hasText: /^$/ }).nth(5).click();

  // await page1.waitForTimeout(900000); 
  await page1.getByText('SRX1500-02', { exact: true }).click();
  await page1.getByRole('link', { name: 'WAN Edge Insights' }).click();
  await page1.getByText('Configured').click();
  try {
    await expect(page1.getByText('Configured')).toBeVisible();
  } catch (error) {
    await page1.close();
    throw error;
  }

  await page1.getByRole('listitem').filter({ hasText: 'WAN Edges' }).click();
  await page1.getByLabel('WAN Edges').getByText('WAN Edges').click();
  await page1.getByText('SRX1500-02', { exact: true }).click();
  await page1.getByRole('button', { name: 'Utilities' }).click();
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('menuitem', { name: 'Remote Shell' }).click();
  const page2 = await page2Promise;
  const terminalInput = page2.getByRole('textbox', { name: 'Terminal input' });
  await expect(page2.getByText('mist@SRX1500-02>')).toBeVisible({ timeout: 10000 });
  await terminalInput.click();
  await terminalInput.pressSequentially('show security pki ca-certificate');
  await terminalInput.press('Enter');
  await expect(terminalInput.getByText('mist@SRX1500-02>')).toBeVisible({ timeout: 10000 });
  await terminalInput.click();
  await terminalInput.pressSequentially('show security pki local-certificate');
  await terminalInput.press('Enter');
  await expect(terminalInput.getByText('mist@SRX1500-02>')).toBeVisible({ timeout: 10000 });
  await terminalInput.click();
  await terminalInput.pressSequentially('show security flow session destination-port 6514');
  await terminalInput.press('Enter');
  await terminalInput.screenshot({ path: 'remote-shell.png', fullPage: true });
});