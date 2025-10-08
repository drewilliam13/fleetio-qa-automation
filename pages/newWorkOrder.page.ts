import { Page } from "@playwright/test";

export class NewWorkOrderPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  vehicleSelectContainer = '[data-testid="vehicle_id-react-select-container"]';
  vehicleSelectMenu = '[data-testid="vehicle_id-react-select-menu"]';
  saveWorkOrderButton = 'button:has-text("Save Work Order")';

  // Methods
  async selectVehicle(vehicleName: string) {
    await this.page.click(this.vehicleSelectContainer);
    await this.page.click(`${this.vehicleSelectMenu} >> text=${vehicleName}`);
  }
}
