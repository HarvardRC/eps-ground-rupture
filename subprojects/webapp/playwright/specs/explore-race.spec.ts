// The offset calculation is local. Only confirming a result yields to the
// browser, so leaving before that frame must still cancel the calculation.

import { expect, test } from '@playwright/test';
import { Net } from '../support';
import {
  REVIEW_HEADING, SITE_HEADING, action, explorerReady, expectStepClosed, gotoExplore, heading,
  pickSample, settleFrames, stepButton, typeEntry,
} from '../explore-support';

test.describe.configure({ timeout: 120_000 });

test('offset estimates, review and restore need no regression download', async ({ page }) => {
  const net = await new Net(page).install();
  net.abort('regression-');
  await gotoExplore(page);
  await pickSample(page, 'illustrative');
  await action(page, 'Continue to fault slip').click();
  const cells = page.locator('#gx-offset-feedback tbody tr td:first-of-type');
  // 3 m divided by the sine of 30° or 40°. The 30° estimate exceeds 5 m.
  await expect(cells).toHaveText(['≈ 0.00–6.00 m', '≈ 0.00–4.67 m']);
  await expect(page.locator('#gx-offset-feedback .gx-warning')).toContainText('At 30°');
  await expect(page.locator('[data-action="retry-regression"]')).toHaveCount(0);

  await typeEntry(page, 'offsetMax', '0');
  await expect(cells).toHaveText(['≈ 0.00–0.00 m', '≈ 0.00–0.00 m']);
  await page.locator('[data-action="offset-shortcut"]').click();
  await expect(page.locator('#gx-offsetMax')).toHaveValue('2.5');
  await expect(cells).toHaveText(['≈ 0.00–5.00 m', '≈ 0.00–3.89 m']);
  await expect(page.locator('#gx-offset-feedback .gx-warning')).toHaveCount(0);
  await action(page, 'Review scenario').click();
  await expect(heading(page)).toHaveText(REVIEW_HEADING);
  await expect(page.locator('.gx-review-section .gx-conversions tbody td:first-of-type')).toHaveText(['≈ 0.00–5.00 m', '≈ 0.00–3.89 m']);
  await action(page, 'Show results').click();
  await page.locator('.gx-context').waitFor();
  await page.reload();
  await explorerReady(page);
  await expect(page.locator('.gx-restored')).toBeVisible();
  await page.locator('#gx-full-scenario summary').click();
  await expect(page.locator('#gx-full-scenario .gx-conversions tbody td:first-of-type')).toHaveText(['≈ 0.00–5.00 m', '≈ 0.00–3.89 m']);
  expect(net.requested('scenario-')).toBeGreaterThan(0);
  expect(net.requested('regression-')).toBe(0);
});

test('leaving before a pending confirmation finishes keeps the reader on the site step', async ({ page }) => {
  await gotoExplore(page);
  await pickSample(page, 'illustrative');
  await action(page, 'Continue to fault slip').click();
  await action(page, 'Review scenario').click();
  await expect(heading(page)).toHaveText(REVIEW_HEADING);
  // Do both in one task to navigate before the confirmation's animation frame.
  await page.evaluate(() => {
    document.querySelector<HTMLButtonElement>('#gre-explore button[data-action="confirm"]')!.click();
    document.querySelector<HTMLButtonElement>('#gre-explore .gx-steps button[data-step="site"]')!.click();
  });
  await settleFrames(page);
  await expect(heading(page)).toHaveText(SITE_HEADING);
  await expectStepClosed(page, 'results');
  await stepButton(page, 'review').click();
  await expect(action(page, 'Show results')).toBeEnabled();
  await action(page, 'Show results').click();
  await expect(page.locator('.gx-context')).toBeVisible();
});
