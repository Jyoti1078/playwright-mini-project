                    //with tags
import { test, expect } from '@playwright/test';
import { GooglePage } from '../pages/google.page';

test.describe('Google page basic actions using POM', () => {

  test('@smoke @search Verify Google search using keyboard action', async ({ page }) => {

    const googlePage = new GooglePage(page);

    await googlePage.openGoogle();
    await expect.soft(page).toHaveTitle(/Google/);

    const isSearchVisible = await googlePage.isSearchBoxVisible();
    expect.soft(isSearchVisible).toBeTruthy();

    await googlePage.enterSearchText('Playwright automation');
    await googlePage.pressEnterKey();

    await page.waitForLoadState('networkidle');
    await expect.soft(page).toHaveURL(/search/);
  });


  test('@regression @negative Verify search is not performed when Enter is pressed without input', async ({ page }) => {

    const googlePage = new GooglePage(page);

    await googlePage.openGoogle();
    await googlePage.pressEnterWithoutSearch();

    await expect.soft(page).toHaveURL(/google\.com/);
  });


  test('Verify advanced user actions on Google page', async ({ page }) => {
  const googlePage = new GooglePage(page);

  await googlePage.openGoogle();

  // Important wait
  await expect.soft(page).toHaveTitle(/Google/);

  await googlePage.performAdvancedUserActions();

  // Final assertion
  await expect.soft(page).toHaveURL(/google/);
});
});


