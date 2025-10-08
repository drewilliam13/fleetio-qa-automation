import { Page } from "@playwright/test";

export class LeftMenu {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  serviceMenuItem = '[data-testid="base-nav-item-accordion-service"]';
}
