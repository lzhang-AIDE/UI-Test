import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://manage-staging.mistsys.com/');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('lzhang@juniper.net');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Next' }).click();
  const page1 = await page1Promise;
  await page1.goto('https://manage-staging.mistsys.com/signin.html?e=DYLwFghgdg5gAgKwK5QJYAcCmAnAdFTAFyA#!signin');
  await page1.getByRole('textbox', { name: 'Password' }).click();
  await page1.getByRole('textbox', { name: 'Password' }).fill('Embe1mpls');
  await page1.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page1.getByRole('button', { name: 'Sign In', exact: true }).click();
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('button', { name: 'Automation_Cynthia' }).click();
  const page2 = await page2Promise;
  await page2.goto('https://manage-staging.mistsys.com/admin/?org_id=76bd3d9a-48b8-468f-83c1-6fb2544f7815#!dashboard/insights/1be29b2d-944a-47e4-af37-ed7279a511fa');
  await page2.getByText('Inventory').click();
  await page2.getByRole('tab', { name: 'WAN Edges' }).click();
  await page2.locator('tr').filter({ hasText: 'Connectedprisma_spoke14c:96:' }).getByLabel('Name').click();
  await expect(page2.getByLabel('Secure Edge Connector Details')).toMatchAriaSnapshot(`
    - img
    - searchbox "Filter"
    - button "Select table columns":
      - img
    - text: 2 Tunnels
    - button "Table previous page"
    - text: 1-2 of 2
    - button "Table next page"
    - table:
      - rowgroup:
        - row "Tunnel Name Peer Host Peer IP Status RX Bytes TX Bytes RX Packets TX Packets Last Event Protocol Uptime Priority WAN Port Last Seen":
          - columnheader "Tunnel Name":
            - text: ""
            - img
          - columnheader "Peer Host"
          - columnheader "Peer IP"
          - columnheader "Status"
          - columnheader "RX Bytes"
          - columnheader "TX Bytes"
          - columnheader "RX Packets"
          - columnheader "TX Packets"
          - columnheader "Last Event"
          - columnheader "Protocol"
          - columnheader "Uptime"
          - columnheader "Priority"
          - columnheader "WAN Port"
          - columnheader "Last Seen"
      - rowgroup:
        - row "Tunnel Name Peer Host Peer IP Status RX Bytes TX Bytes RX Packets TX Packets Last Event Protocol Uptime Priority WAN Port Last Seen":
          - cell "Tunnel Name": Prisma_WAN0
          - cell "Peer Host": /\\d+\\.\\d+\\.\\d+\\.\\d+/
          - cell "Peer IP": /\\d+\\.\\d+\\.\\d+\\.\\d+/
          - cell "Status": Connected
          - cell "RX Bytes"
          - cell "TX Bytes": /\\d+\\.\\d+ KB/
          - cell "RX Packets"
          - cell "TX Packets"
          - cell "Last Event"
          - cell "Protocol"
          - cell "Uptime": /\\d+[hmsp]+ [\\d,.]+[bkmBKM]+/
          - cell "Priority"
          - cell "WAN Port"
          - cell "Last Seen": /[A-Za-z]+ \\d{1,2}, \\d+ \\d{1,2}:\\d+:\\d+ (AM|PM)/
        - row "Tunnel Name Peer Host Peer IP Status RX Bytes TX Bytes RX Packets TX Packets Last Event Protocol Uptime Priority WAN Port Last Seen":
          - cell "Tunnel Name": Prisma_WAN1
          - cell "Peer Host": /\\d+\\.\\d+\\.\\d+\\.\\d+/
          - cell "Peer IP": /\\d+\\.\\d+\\.\\d+\\.\\d+/
          - cell "Status": Disconnected
          - cell "RX Bytes"
          - cell "TX Bytes"
          - cell "RX Packets"
          - cell "TX Packets"
          - cell "Last Event": Negotiation failed with error code AUTHENTICATION_FAILED received from peer
          - cell "Protocol"
          - cell "Uptime"
          - cell "Priority"
          - cell "WAN Port"
          - cell "Last Seen": /[A-Za-z]+ \\d{1,2}, \\d+ \\d{1,2}:\\d+:\\d+ (AM|PM)/
    `);
  await page2.getByRole('link', { name: 'WAN Edge Insights' }).click();
  await page2.getByText(/WAN Edge Tunnel Auto Provision Failed/).first().click();
  await expect(page2.locator('#app-body')).toMatchAriaSnapshot(`
    - heading "WAN Edge Events" [level=2]
    - tablist:
      - tab /\\d+ Total/ [selected]
      - tab /\\d+ Good/
      - tab /\\d+ Neutral/
      - tab /\\d+ Bad/
    - log
    - text: Showing All Types
    - combobox
    - log
    - text: Showing All Ports
    - combobox
    - listitem:
      - paragraph: WAN Edge Tunnel Auto Provision Failed
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: WAN Edge Tunnel Auto Provision Failed
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: Configured
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: WAN Edge Tunnel Up
      - img
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: WAN Edge Tunnel Auto Provision Succeeded
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: WAN Edge Tunnel Down
      - img
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: GW Tunnel Provision In Progress
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: WAN Edge Tunnel Up
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - listitem:
      - paragraph: Configured
      - paragraph: /\\d{1,2}:\\d+:\\d+:\\d+ (AM|PM) [A-Za-z]+ \\d{1,2}, \\d+/
    - paragraph: Text
    - paragraph: "Tunnel deploy failed for [Prisma_WAN1: Could not deploy tunnel Prisma_WAN1 for provider prisma-ipsec, Prisma_WAN0: Could not deploy tunnel Prisma_WAN0 for provider prisma-ipsec]"
    `);
});