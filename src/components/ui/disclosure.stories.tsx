import { expect, userEvent, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";
import { ScrollArea } from "./scroll-area";

const meta = preview.meta({ title: "ui/Disclosure" });

export const AccordionDefault = meta.story({
  name: "Accordion",
  render: () => (
    <Accordion className="w-96">
      <AccordionItem value="a">
        <AccordionTrigger>What is a semantic token?</AccordionTrigger>
        <AccordionContent>A named role that maps to a primitive color.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Why two themes?</AccordionTrigger>
        <AccordionContent>Light and dark share the same token names.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "What is a semantic token?" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
  },
});

export const ScrollAreaDefault = meta.story({
  name: "ScrollArea",
  render: () => (
    <ScrollArea className="h-40 w-64 rounded-lg border">
      <ul className="p-3">
        {Array.from({ length: 20 }, (_, i) => (
          <li key={i} className="py-1 text-sm">
            Row {i + 1}
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Row 1")).toBeVisible();
  },
});
