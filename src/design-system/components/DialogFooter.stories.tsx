import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { AlertDialogFooter, DialogFooter } from "./DialogFooter";

const meta = preview.meta({
  component: DialogFooter,
  render: () => (
    <div className="grid w-96 gap-4 rounded-xl bg-bg-surface p-4">
      <p className="text-body2">Delete this report?</p>
      <DialogFooter data-testid="footer">
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </DialogFooter>
      <AlertDialogFooter data-testid="alert-footer">
        <Button variant="ghost">Cancel</Button>
        <Button>Continue</Button>
      </AlertDialogFooter>
    </div>
  ),
});

// the footer is just a row: no fill, no divider, no bleed past the dialog padding
export const Plain = meta.story({
  play: async ({ canvas }) => {
    for (const id of ["footer", "alert-footer"]) {
      const f = canvas.getByTestId(id);
      const cs = getComputedStyle(f);
      await expect(cs.backgroundColor).toBe("rgba(0, 0, 0, 0)");
      await expect(cs.borderTopWidth).toBe("0px");
      await expect(cs.marginLeft).toBe("0px");
      await expect(cs.marginBottom).toBe("0px");
      await expect(cs.paddingLeft).toBe("0px");
    }
  },
});
export const PlainDark = Plain.extend({ globals: { theme: "dark" } });
