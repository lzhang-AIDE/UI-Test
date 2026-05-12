import { test, expect } from '@playwright/test';

async function navigateToWanEdges(page: any) {
  const mainPage = page;
  // Navigate directly - auth is already stored
  await mainPage.goto('https://manage-staging.mistsys.com/home.html');
  await mainPage.waitForLoadState('networkidle');
  const page1Promise = mainPage.waitForEvent('popup');
  await mainPage.getByRole('button', { name: 'Portugal_Cloned' }).click();
  const page1 = await page1Promise;
  return { mainPage, page1 };
}

test('01-Step 1: Navigate to WAN Edges', async ({ page }) => {
  const { mainPage, page1 } = await navigateToWanEdges(page);
  
  try {
    await page1.getByText('Organization').click();
    await page1.getByText('Inventory').click();
    await page1.getByRole('tab', { name: 'WAN Edges' }).click();
    await expect(page1.getByRole('tab', { name: 'WAN Edges' })).toBeVisible();
  } catch (error) {
    console.error('Step 1 error:', error);
    if (page1 && !page1.isClosed()) {
      await page1.screenshot({ path: `test-results/screenshots/error-step1-${Date.now()}.png`, fullPage: true });
    }
    throw error;
  } finally {
    if (page1 && !page1.isClosed()) {
      await page1.close();
    }
    if (mainPage && !mainPage.isClosed()) {
      await mainPage.close();
    }
  }
});

test('02-Step 2: Run remote shell checks', async ({ page }) => {
  const { mainPage, page1 } = await navigateToWanEdges(page);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0] + '_' + new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
  let page2: any;

  try {
    await page1.getByText('Organization').click();
    await page1.getByText('Inventory').click();
    await page1.getByRole('tab', { name: 'WAN Edges' }).click();
    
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
  } catch (error) {
    console.error('Step 2 error:', error);
    if (page1 && !page1.isClosed()) {
      await page1.screenshot({ path: `test-results/screenshots/error-step2-${Date.now()}.png`, fullPage: true });
    }
    if (page2 && !page2.isClosed()) {
      await page2.screenshot({ path: `test-results/screenshots/error-step2-page2-${Date.now()}.png`, fullPage: true });
    }
    throw error;
  } finally {
    if (page2 && !page2.isClosed()) {
      await page2.close();
    }
    if (page1 && !page1.isClosed()) {
      await page1.close();
    }
    if (mainPage && !mainPage.isClosed()) {
      await mainPage.close();
    }
  }
});

test('03-Step 3: Verify Applications count', async ({ page }) => {
  const { mainPage, page1 } = await navigateToWanEdges(page);
  
  try {
    await page1.getByText('Organization').click();
    await page1.getByText('Inventory').click();
    await page1.getByRole('tab', { name: 'WAN Edges' }).click();
    
    await page1.getByText('csp-srx345-mist-01-z', { exact: true }).click();
    await page1.getByRole('link', { name: 'WAN Edge Insights' }).click();
    await page1.getByText('Apps (All)').click();
    
    await expect(page1.locator('#app-body')).toMatchAriaSnapshot(`- text: /[1-9]\\d* Apps \\(All\\)/`);
    await expect(page1.getByText('Apps (All)')).toBeVisible();
  } catch (error) {
    console.error('Step 3 error:', error);
    if (page1 && !page1.isClosed()) {
      await page1.screenshot({ path: `test-results/screenshots/error-step3-${Date.now()}.png`, fullPage: true });
    }
    throw error;
  } finally {
    if (page1 && !page1.isClosed()) {
      await page1.close();
    }
    if (mainPage && !mainPage.isClosed()) {
      await mainPage.close();
    }
  }
});

test('04-Step 4: Capture Application Path Insights', async ({ page }) => {
  const { mainPage, page1 } = await navigateToWanEdges(page);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0] + '_' + new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
  
  try {
    await page1.getByText('Organization').click();
    await page1.getByText('Inventory').click();
    await page1.getByRole('tab', { name: 'WAN Edges' }).click();
    
    await page1.getByText('csp-srx345-mist-01-z', { exact: true }).click();
    await page1.getByRole('link', { name: 'WAN Edge Insights' }).click();
    await page1.getByText('Apps (All)').click();
    
    const appInsightsHeading = page1.getByRole('heading', { name: 'Application Path Insights' }).first();
    const appBody = page1.locator('#app-body');

    // Retry scrolling down to handle lazy rendering/virtualized content.
    for (let i = 0; i < 8; i++) {
      if (await appInsightsHeading.isVisible()) {
        break;
      }
      await page1.mouse.wheel(0, 1200);
      await page1.waitForTimeout(500);
    }

    await expect(appInsightsHeading).toBeVisible({ timeout: 15000 });
    await appBody.scrollIntoViewIfNeeded();
    await expect(appBody).toBeVisible();
    await appBody.screenshot({
      path: `test-results/screenshots/app-insights-${timestamp}.png`
    });
  } catch (error) {
    console.error('Step 4 error:', error);
    if (page1 && !page1.isClosed()) {
      await page1.screenshot({ path: `test-results/screenshots/error-step4-${Date.now()}.png`, fullPage: true });
    }
    throw error;
  } finally {
    if (page1 && !page1.isClosed()) {
      await page1.close();
    }
    if (mainPage && !mainPage.isClosed()) {
      await mainPage.close();
    }
  }
});
