import { Page } from "@playwright/test";

export class WorkOrdersPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  addWorkOrderButton = '[type="button"]:has-text("Add Work Order")';

  // Methods
  async open(userId: string) {
    await this.page.goto(`/${userId}/work_orders`);
  }
}
