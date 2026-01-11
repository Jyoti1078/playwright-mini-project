import { Page } from '@playwright/test';

export class GooglePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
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

}




               //import { Page } from '@playwright/test'; 
//We are borrowing Playwright’s Page object
//Page = browser tab
//Anything we do on a website (click, type, open URL) happens on Page
//Think of Page like:
//“One Chrome tab controlled by automation”

                  //export class GooglePage {
//We are creating a class named GooglePage
//This class represents one web page
//👉 Manual tester thinking:
//“This file is for Google page actions only
//export means: Other files (tests) can use this class

                //readonly page: Page;
//We are creating a variable called page
//Its type is Page (Playwright browser tab)
//readonly means: Once assigned, it cannot be changed accidentally
//👉 In simple words: “This class will always work with the same browser tab”

/*
  constructor(page: Page) {
    this.page = page;
  }
    */


//constructor runs automatically when this class is used
//We are receiving the browser tab from the test
//this.page = page means: Save the browser tab inside this class
//👉 Manual analogy: “Test gives me the browser, I store it and use it”

/*
  async openGoogle() {
    await this.page.goto('https://www.google.com');
  }

  async verifyTitle() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
*/