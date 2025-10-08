import { Page, expect } from "@playwright/test";

export class WorkOrderRecordPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  detailsCardHeader = '.card-header:has-text("Details")';
  moreActionsButton = '[name="more-horiz"]';
  deleteMenuItem = '[role="menuitem"]:has-text("Delete")';
  deleteWorkOrderButton = '[data-testid="confirmation-submit-button"]';
  toastCloseButton = '[data-testid="toast-close-btn"]';

  // Methods
  async expectVehicleInDetails(vehicleName: string) {
    const vehicleLocator = this.page
      .locator(this.detailsCardHeader)
      .locator("..")
      .locator(`a:has-text("${vehicleName}")`);

    await expect(vehicleLocator).toBeVisible();
  }

  async deleteWorkOrder() {
    await this.page.click(this.moreActionsButton);
    await this.page.click(this.deleteMenuItem);
    await this.page.click(this.deleteWorkOrderButton);
    await this.page.click(this.toastCloseButton);
  }
}
