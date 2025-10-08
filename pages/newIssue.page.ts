import { Page } from "@playwright/test";

export class NewIssuePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  vehicleSelectContainer = '[data-testid="asset_id-react-select-container"]';
  vehicleSelectMenu = '[data-testid="asset_id-react-select-menu"]';
  summaryInput = '[data-testid="summary-input-text"]';
  saveIssueButton = 'button:has-text("Save Issue")';

  // // Methods
  async selectVehicle(vehicleName: string) {
    await this.page.click(this.vehicleSelectContainer);
    await this.page.click(`${this.vehicleSelectMenu} >> text=${vehicleName}`);
  }
}
