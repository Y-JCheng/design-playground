import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { InfoTooltip } from "./InfoTooltip";

const meta = preview.meta({
  component: InfoTooltip,
  args: { label: "Recognised revenue, net of refunds, in USD. Updated every 15 minutes." },
  decorators: [
    (Story) => (
      <div className="flex items-center gap-1 py-12">
        <h3 className="text-h6">Monthly revenue</h3>
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "More information" });
    // the target is 24px, the WCAG 2.2 AA minimum
    await expect(trigger.offsetWidth).toBe(24);
    await expect(trigger.offsetHeight).toBe(24);
    // info (primary) colour marks it as interactive
    const probe = document.createElement("i");
    probe.style.color = "var(--action-primary-bg)";
    document.body.append(probe);
    const info = getComputedStyle(probe).color;
    probe.remove();
    await expect(getComputedStyle(trigger).color).toBe(info);
    await userEvent.hover(trigger);
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')?.textContent).toContain("net of refunds"));
  },
});

// keyboard users open it by focusing the button, and Escape closes it
export const Keyboard = meta.story({
  play: async ({ userEvent }) => {
    await userEvent.tab();
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).not.toBeNull());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).toBeNull());
  },
});

export const Right = meta.story({ args: { side: "right" } });
