import { Page, Locator } from '@playwright/test';

export class GooglePage {
  readonly page: Page;
  readonly searchBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('textarea[name="q"]');
  }
  //page navigation
  async openGoogle() {
    await this.page.goto('https://www.google.com'); 
  }

  async verifyTitle() {
    await this.page.waitForLoadState('domcontentloaded');
  }
  //visibility of field
  async isSearchBoxVisible(): Promise<boolean> {   
  const searchBox = this.page.locator('textarea[name="q"]');
  return await searchBox.isVisible();
}
   //text input
async enterSearchText(text: string) {   
  const searchBox = this.page.locator('textarea[name="q"]');
  await searchBox.fill(text);
}
//keyboard action
  async pressEnterKey() {  
  await this.page.keyboard.press('Enter');
}

// check if Google Search button is visible
async searchFromKeyboard(text: string) {
  const searchBox = this.page.locator('textarea[name="q"]');
  await searchBox.fill(text);
  await this.page.keyboard.press('Enter');
}

// click Google Search button
async clickGoogleSearchButton() {
  const searchBtn = this.page.locator('input[name="btnK"]');
  await searchBtn.click();
}

// check if "I'm Feeling Lucky" button is visible
async isFeelingLuckyButtonVisible(): Promise<boolean> {
  const luckyBtn = this.page.locator('input[name="btnI"]');
  return await luckyBtn.isVisible();
}

// wait until Google page is fully loaded
async waitForPageToLoad() {
  await this.page.waitForLoadState('networkidle');
}

// take screenshot for evidence
async takeScreenshot(fileName: string) {
  await this.page.screenshot({ path: `screenshots/${fileName}` });
}

// validate page title contains expected text
async verifyTitleContains(expectedText: string) {
  const title = await this.page.title();
  return title.includes(expectedText);
}
// press Enter without typing anything
async pressEnterWithoutSearch() {
  const searchBox = this.page.locator('textarea[name="q"]');
  await searchBox.click();
  await this.page.keyboard.press('Enter');
}


async performAdvancedUserActions() {
  // Ensure search box is visible first
  await this.searchBox.waitFor({ state: 'visible' });

  // Hover
  await this.searchBox.hover();

  // Type text
  await this.searchBox.fill('Playwright advanced actions');

  // Small wait (important for WebKit)
  await this.page.waitForTimeout(500);

  // Clear input
  await this.searchBox.clear();

  // Type again
  await this.searchBox.fill('Playwright automation');

  // Scroll page
  await this.page.mouse.wheel(0, 500);

  // Reload page
  await this.page.reload();

  // Wait after reload
  await this.searchBox.waitFor({ state: 'visible' });
}
}              