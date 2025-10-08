import { test, expect } from "@playwright/test";

import { WorkOrdersPage } from "../../pages/workOrders.page";
import { NewWorkOrderPage } from "../../pages/newWorkOrder.page";
import { WorkOrderRecordPage } from "../../pages/workOrderRecord.page";

import { IssuesPage } from "../../pages/issues.page";
import { NewIssuePage } from "../../pages/newIssue.page";
import { IssueRecordPage } from "../../pages/issueRecord.page";

import userdata from "../../fixtures/userdata.json";

test.use({ storageState: "utils/storageState.json" });
const { userId, vehicles } = userdata.fleetManager;

test("Work Order - create and verify", async ({ page }) => {
  const workOrdersPage = new WorkOrdersPage(page);
  const newWorkOrderPage = new NewWorkOrderPage(page);
  const workOrderRecordPage = new WorkOrderRecordPage(page);
  const vehicleName = vehicles[0].name;

  //test steps
  await workOrdersPage.open(userId);
  await page.click(workOrdersPage.addWorkOrderButton);
  await newWorkOrderPage.selectVehicle(vehicleName);
  await page.click(newWorkOrderPage.saveWorkOrderButton);

  //verify
  try {
    await expect(page).toHaveURL(/work_orders\/\d+$/);
    await workOrderRecordPage.expectVehicleInDetails(vehicleName);

  //cleanup
  } finally {
    await workOrderRecordPage.deleteWorkOrder().catch((err) => {
      console.warn("Failed to delete work order during cleanup:", err);
    });
  }
});

test("Issue - create and convert to work order", async ({ page }) => {
  const issuesPage = new IssuesPage(page);
  const newIssuePage = new NewIssuePage(page);
  const issueRecordPage = new IssueRecordPage(page);
  const newWorkOrderPage = new NewWorkOrderPage(page);
  let workOrderRecordPage;

  // test steps
  await issuesPage.open(userId);
  await page.click(issuesPage.addIssueButton);
  await newIssuePage.selectVehicle(vehicles[0].name);
  await page.fill(newIssuePage.summaryInput, "Test issue summary");
  await page.click(newIssuePage.saveIssueButton);
  try {
    await page.click(issueRecordPage.resolveButton);

    const [newPage] = await Promise.all([
      page.context().waitForEvent("page"),
      page.click(issueRecordPage.addToWorkOrderMenuItem),
    ]);
    workOrderRecordPage = new WorkOrderRecordPage(newPage);

    await newPage.click(newWorkOrderPage.saveWorkOrderButton);

    // verify
    await expect(newPage).toHaveURL(/work_orders\/\d+$/);
    await workOrderRecordPage.expectVehicleInDetails(vehicles[0].name);
  } finally {
    // cleanup
    await workOrderRecordPage.deleteWorkOrder().catch((err) => {
      console.warn("Failed to delete work order during cleanup:", err);
    });
    await issueRecordPage.deleteIssue().catch((err) => {
      console.warn("Failed to delete issue during cleanup:", err);
    });
  }
});
