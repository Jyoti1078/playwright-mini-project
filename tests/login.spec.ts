/*
                //with POM
                
import { test, expect } from '@playwright/test';
import { GooglePage } from '../pages/google.page';

test('Verify Google homepage opens successfully', async ({ page }) => {
  const googlePage = new GooglePage(page);

  await googlePage.openGoogle();
  await expect(page).toHaveTitle(/Google/);
});
*/
                    //with tags
import { test, expect } from '@playwright/test';
import { GooglePage } from '../pages/google.page';

test.describe('Google page basic actions using POM', () => {

  test('@smoke @search Verify Google search using keyboard action', async ({ page }) => {

    const googlePage = new GooglePage(page);

    await googlePage.openGoogle();
    await expect(page).toHaveTitle(/Google/);

    const isSearchVisible = await googlePage.isSearchBoxVisible();
    expect(isSearchVisible).toBeTruthy();

    await googlePage.enterSearchText('Playwright automation');
    await googlePage.pressEnterKey();

    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/search/);
  });

  test('@regression @negative Verify search is not performed when Enter is pressed without input', async ({ page }) => {

    const googlePage = new GooglePage(page);

    await googlePage.openGoogle();
    await googlePage.pressEnterWithoutSearch();

    await expect(page).toHaveURL(/google\.com/);
  });

});

                              //Without tags
/*
import { test, expect } from '@playwright/test';
import { GooglePage } from '../pages/google.page';

test.describe('Google page basic actions using POM', () => {

  let googlePage: GooglePage;

  test.beforeEach(async ({ page }) => {
    googlePage = new GooglePage(page);
    await googlePage.openGoogle();
  });

test('@smoke Verify Google search using keyboard action', async ({ page }) => {

    await expect(page).toHaveTitle(/Google/);

    const isSearchVisible = await googlePage.isSearchBoxVisible();
    expect(isSearchVisible).toBeTruthy();

    await googlePage.enterSearchText('Playwright automation');
    await googlePage.pressEnterKey();

    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/search/);

    await page.screenshot({ path: 'screenshots/google-search-result.png' });
  });

  test('Verify search is not performed when Enter is pressed without input', async ({ page }) => {

    await googlePage.pressEnterWithoutSearch();
    await expect(page).toHaveURL(/google\.com/);
  });

});
*/



              //without POM 
/*
import { test, expect } from '@playwright/test';

test('Open Google and verify title', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});
*/
