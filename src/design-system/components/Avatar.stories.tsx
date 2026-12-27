import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Avatar, AvatarBadge, AvatarFallback } from "./Avatar";

const meta = preview.meta({
  component: Avatar,
  render: (args) => (
    <Avatar {...args} data-testid="avatar">
      <AvatarFallback>MC</AvatarFallback>
      <AvatarBadge status="online" />
    </Avatar>
  ),
});

// no border (the vendor hairline ring is off); a small shadow lifts it instead
export const NoBorderLifted = meta.story({
  play: async ({ canvas }) => {
    const root = canvas.getByTestId("avatar");
    await expect(getComputedStyle(root, "::after").borderTopWidth).toBe("0px");
    await expect(getComputedStyle(root).boxShadow).not.toBe("none");
  },
});
export const NoBorderLiftedDark = NoBorderLifted.extend({ globals: { theme: "dark" } });

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-end gap-3">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <Avatar key={s} size={s}>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
});
