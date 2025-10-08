import { Page, expect } from "@playwright/test";

export class IssueRecordPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  resolveButton = 'button:has-text("Resolve")';
  addToWorkOrderMenuItem = '[role="menuitem"]:has-text("Add to Work Order")';
  moreActionsButton = '[name="more-horiz"]';
  deleteMenuItem = '[role="menuitem"]:has-text("Delete")';
  deleteIssueButton = '[data-testid="confirmation-submit-button"]';

  // Methods
  async deleteIssue() {
    await this.page.click(this.moreActionsButton);
    await this.page.click(this.deleteMenuItem);
    await this.page.click(this.deleteIssueButton);
  }
}
