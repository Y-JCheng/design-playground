import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { SaasApp } from "./SaasApp";

const meta = preview.meta({ component: SaasApp, parameters: { layout: "fullscreen" } });

export const Overview = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toBeVisible();
    await waitFor(() => expect(canvas.getByText("$74.2k")).toBeVisible());
  },
});

export const Customers = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Customers" }));
    await waitFor(() => expect(canvas.getByText("Acme Robotics")).toBeVisible());
    await userEvent.type(canvas.getByLabelText("Search customers"), "globex");
    await waitFor(() => expect(canvas.queryByText("Acme Robotics")).toBeNull());
  },
});

export const Billing = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Billing" }));
    await expect(canvas.getByText("$1,216")).toBeVisible();
    await userEvent.click(canvas.getByRole("radio", { name: /Enterprise/ }));
    await expect(canvas.getByText("$3,072")).toBeVisible();
  },
});

export const Settings = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(canvas.getByLabelText("Name")).toHaveValue("Northwind Cloud");
  },
});

// the 4px brand stripe is the only brand touch beyond the logo mark
export const BrandStripe = meta.story({
  play: async ({ canvasElement }) => {
    const stripe = canvasElement.querySelector<HTMLElement>("div[aria-hidden].h-1")!;
    await expect(stripe.offsetHeight).toBe(4);
    await expect(getComputedStyle(stripe).backgroundColor).toBe("rgb(200, 16, 46)");
  },
});
