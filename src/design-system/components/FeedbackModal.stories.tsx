import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { FeedbackModal } from "./FeedbackModal";

const onSend = fn();
const onCancel = fn();

function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Give feedback</Button>
      <FeedbackModal open={open} onOpenChange={setOpen} title="Why wasn't this useful?" message="Your answer helps us improve these insights." onSend={onSend} onCancel={onCancel} />
    </>
  );
}

const meta = preview.meta({ component: Demo, beforeEach: () => { onSend.mockClear(); onCancel.mockClear(); } });

const dialog = () => screen.findByRole("dialog");

export const Send = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Give feedback" }));
    const d = await dialog();
    await expect(d).toBeVisible();
    await userEvent.type(screen.getByRole("textbox", { name: /more details/i }), "Too generic");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(onSend).toHaveBeenCalledWith("Too generic");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
});

// the details are optional: Send works with nothing typed
export const SendEmpty = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Give feedback" }));
    await dialog();
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(onSend).toHaveBeenCalledWith("");
  },
});

export const Cancel = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Give feedback" }));
    await dialog();
    await userEvent.type(screen.getByRole("textbox", { name: /more details/i }), "draft");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await expect(onCancel).toHaveBeenCalled();
    await expect(onSend).not.toHaveBeenCalled();
    // reopening shows an empty field: the draft is cleared on close
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await userEvent.click(canvas.getByRole("button", { name: "Give feedback" }));
    await dialog();
    await expect(screen.getByRole("textbox", { name: /more details/i })).toHaveValue("");
  },
});

export const CloseButton = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Give feedback" }));
    await dialog();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
});
