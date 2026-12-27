import { expect, fn, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { NOTIFICATION_VARIANTS, Notification, NotificationHost, notifications } from "./Notification";

const meta = preview.meta({ component: Notification });

export const Default = meta.story({
  args: { title: "Report queued", message: "It will arrive within a few minutes.", onClose: fn() },
  play: async ({ canvas, args, userEvent }) => {
    await expect(canvas.getByText("Report queued")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss notification" }));
    await expect(args.onClose).toHaveBeenCalled();
  },
});

export const Variants = meta.story({
  render: () => (
    <div className="grid gap-4">
      {NOTIFICATION_VARIANTS.map((v) => (
        <Notification key={v} variant={v} title={v} message="What happened, in a sentence." onClose={() => {}} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    // status is carried by a screen-reader label as well as the icon tint
    for (const label of ["Information:", "Success:", "Warning:", "Error:"]) {
      await expect(canvasElement.textContent).toContain(label);
    }
  },
});

export const WithAction = meta.story({
  args: { variant: "error", title: "Sync failed", message: "The billing provider did not answer.", action: { label: "Retry", onClick: fn() }, onClose: fn() },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Retry" }));
    await expect(args.action?.onClick).toHaveBeenCalled();
    await expect(args.onClose).toHaveBeenCalled();
  },
});

export const TitleOnly = meta.story({ args: { variant: "success", title: "Settings saved" } });

export const Dark = meta.story({
  globals: { theme: "dark" },
  args: { variant: "warning", title: "Quota almost used", message: "You have used 90% of this month's queries.", onClose: fn() },
});

// notifications.show raises one through the host; it can be dismissed from the close button
export const Raised = meta.story({
  render: () => (
    <div>
      <NotificationHost />
      <Button onClick={() => notifications.show({ variant: "success", title: "Settings saved", message: "All changes are live." })}>Save</Button>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    const dismiss = await waitFor(() => {
      const el = document.querySelector<HTMLElement>('[data-slot="notification"] button[aria-label="Dismiss notification"]');
      expect(el).not.toBeNull();
      return el!;
    });
    await expect(document.querySelector('[data-slot="notification"]')?.textContent).toContain("Settings saved");
    await userEvent.click(dismiss);
    await waitFor(() => expect(document.querySelector('[data-slot="notification"]')).toBeNull());
  },
});
