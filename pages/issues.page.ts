import { Page } from "@playwright/test";

export class IssuesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  addIssueButton = '[type="button"]:has-text("Add Issue")';

  // Methods
  async open(userId: string) {
    await this.page.goto(`/${userId}/issues`);
  }
}
