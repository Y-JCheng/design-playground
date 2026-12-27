import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/design-system/components/Accordion";
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/design-system/components/Avatar";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { TableRow } from "@/design-system/components/TableRow";
import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { KbdGroup } from "@/components/ui/kbd";
import { Kbd } from "@/design-system/components/Kbd";
import { Table, TableBody, TableCell, TableHead, TableHeader } from "@/components/ui/table";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { DemoRow, DemoSection, SizeGuide } from "../Demo";
import { AVATAR_GUIDE, BADGE_GUIDE, KBD_GUIDE, BASIS_DISPLAY } from "../size-guidance";

const ACCORDION_ITEMS = [
  ["a", "What is a semantic token?", "A named role that maps to a primitive colour."],
  ["b", "Why two themes?", "Light and dark share the same token names."],
  ["c", "Where do components live?", "In design-system/components, wrapping the shadcn primitives."],
] as const;

export function AccordionPanel() {
  return (
    <>
      <DemoSection label="Default" description="A minimal anchor-style toggle: no divider or hover fill, chevron on the left, info-blue label, 24px row.">
        <Accordion multiple defaultValue={["a"]} className="w-96">
          {ACCORDION_ITEMS.map(([v, q, a]) => (
            <AccordionItem key={v} value={v}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </DemoSection>
      <DemoSection label="Variant · separated" description="Each item is its own surface card (16px radius, no border) with a faint tint on hover. Place it on the canvas.">
        <Accordion variant="separated" multiple defaultValue={["c"]} className="w-96">
          {ACCORDION_ITEMS.map(([v, q, a]) => (
            <AccordionItem key={v} value={v}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </DemoSection>
    </>
  );
}

export function AvatarPanel() {
  return (
    <>
      <SizeGuide rows={AVATAR_GUIDE} basis={BASIS_DISPLAY} />
      <DemoSection label="Sizes" description="24 · 32 · 40 (default) · 48 · 56px, the same scale as Button.">
        <DemoRow>
          {(["xs", "sm", "md", "lg", "xl"] as const).map((sz) => (
            <Avatar key={sz} size={sz}>
              <AvatarFallback>YJ</AvatarFallback>
            </Avatar>
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection label="Colors" description="The same soft tints as Badge; every pair is ≥4.5:1.">
        <DemoRow>
          {(["info", "success", "warning", "error", "neutral", "ai"] as const).map((c) => (
            <Avatar key={c} color={c} size="md">
              <AvatarFallback>{c.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection label="Presence" description="The dot is colour-only: say the status in text for assistive tech too.">
        <DemoRow>
          {(["online", "busy", "away", "offline"] as const).map((st) => (
            <Avatar key={st} size="lg" aria-label={`YJ, ${st}`}>
              <AvatarFallback>YJ</AvatarFallback>
              <AvatarBadge status={st} />
            </Avatar>
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection label="Group">
        <AvatarGroup size="md">
          {["YJ", "AB", "CD"].map((n) => (
            <Avatar key={n} size="md">
              <AvatarFallback>{n}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+5</AvatarGroupCount>
        </AvatarGroup>
      </DemoSection>
    </>
  );
}

const BADGE_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

const BADGE_ROWS = [
  ["info", "primary · info"],
  ["success", "success"],
  ["warning", "warning"],
  ["error", "critical · error"],
  ["neutral", "neutral"],
  ["ai", "ai"],
] as const;

export function BadgePanel() {
  return (
    <>
      <SizeGuide rows={BADGE_GUIDE} basis={BASIS_DISPLAY} />
      <DemoSection
        label="Light — color × size"
        description="One variant only: a tint of the status colour with its own text colour (≥4.5:1); the words carry the status, not the colour. Primary is the info blue. Height 16 · 20 · 24 (default) · 28 · 32px."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Color</TableHead>
              {BADGE_SIZES.map((sz) => (
                <TableHead key={sz}>{sz}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {BADGE_ROWS.map(([status, name]) => (
              <TableRow key={status}>
                <TableCell>{name}</TableCell>
                {BADGE_SIZES.map((sz) => (
                  <TableCell key={sz}>
                    <StatusBadge status={status} size={sz}>
                      {sz}
                    </StatusBadge>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DemoSection>
  
    </>
  );
}

export function CardPanel() {
  return (
    <>
      <DemoSection label="Default">
        <Card className="w-80">
          <CardHeader>
            <CardTitle>Monthly revenue</CardTitle>
            <CardDescription>Compared with last month</CardDescription>
            <CardAction>
              <Button size="sm" variant="secondary">
                Export
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-h4">$128,400</p>
          </CardContent>
        </Card>
      </DemoSection>
      <DemoSection label="Raised">
        <Card raised className="w-80">
          <CardHeader>
            <CardTitle>Featured report</CardTitle>
            <CardDescription>Lifts off the page with shadow-raised</CardDescription>
          </CardHeader>
        </Card>
      </DemoSection>
      <DemoSection label="With footer">
        <Card size="sm" className="w-80">
          <CardHeader>
            <CardTitle>Weekly report</CardTitle>
            <CardDescription>Sent every Monday</CardDescription>
          </CardHeader>
          <CardContent>Includes revenue, users and churn.</CardContent>
          <CardFooter>
            <Button size="sm">Edit schedule</Button>
          </CardFooter>
        </Card>
      </DemoSection>
    </>
  );
}

export function KbdPanel() {
  return (
    <>
      <SizeGuide rows={KBD_GUIDE} basis={BASIS_DISPLAY} />
      <DemoSection label="Shortcut">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </DemoSection>
      <DemoSection label="Sizes" description="Height 16 · 20 · 24 (default) · 28 · 32px, the same scale as Badge.">
        <DemoRow>
          {(["xs", "sm", "md", "lg", "xl"] as const).map((sz) => (
            <Kbd key={sz} size={sz}>
              ⌘
            </Kbd>
          ))}
        </DemoRow>
      </DemoSection>
    </>
  );
}

const rows = [
  { region: "North America", revenue: "$128,400", status: "success" as const },
  { region: "Europe", revenue: "$96,250", status: "warning" as const },
  { region: "Latin America", revenue: "$31,120", status: "error" as const },
];

export function TablePanel() {
  return (
    <DemoSection label="Default" description="Row hover mixes in a thin layer of ink; the selected row (second) takes the soft info tint. For sorting and large data see DataGrid.">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Region</TableHead>
            <TableHead>Revenue</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.region} data-state={r.region === rows[1]?.region ? "selected" : undefined}>
              <TableCell>{r.region}</TableCell>
              <TableCell>{r.revenue}</TableCell>
              <TableCell>
                <StatusBadge status={r.status} className="capitalize">
                  {r.status}
                </StatusBadge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DemoSection>
  );
}
