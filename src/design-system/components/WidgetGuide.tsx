"use client";

import { useState } from "react";
import { Switch } from "./Switch";
import { Label } from "./Label";
import { notifications } from "./Notification";
import { Widget, type WidgetMove } from "./Widget";

type Tile = { id: string; title: string; value: string; note: string };

const START: Tile[] = [
  { id: "revenue", title: "Revenue", value: "$74.2k", note: "+9.1% vs last month" },
  { id: "accounts", title: "Active accounts", value: "701", note: "+24 this week" },
  { id: "churn", title: "Churn", value: "2.8%", note: "+0.4 pt" },
  { id: "trials", title: "Trial to paid", value: "31%", note: "-2 pt" },
];

/** Edit-layout demo for Widget: turn on Edit layout, then point at (or Tab into) a tile. */
export function WidgetBoard() {
  const [tiles, setTiles] = useState(START);
  const [editing, setEditing] = useState(true);

  function move(id: string, dir: WidgetMove) {
    setTiles((list) => {
      const i = list.findIndex((t) => t.id === id);
      const j = dir === "previous" ? i - 1 : i + 1;
      if (j < 0 || j >= list.length) return list;
      const next = [...list];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function remove(tile: Tile) {
    const at = tiles.findIndex((t) => t.id === tile.id);
    setTiles((list) => list.filter((t) => t.id !== tile.id));
    notifications.show({
      variant: "default",
      title: `Removed ${tile.title}`,
      action: { label: "Undo", onClick: () => setTiles((list) => [...list.slice(0, at), tile, ...list.slice(at)]) },
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Switch id="widget-editing" checked={editing} onCheckedChange={setEditing} />
        <Label htmlFor="widget-editing">Edit layout</Label>
      </div>
      <div className="grid grid-cols-2 gap-4 desktop:grid-cols-4">
        {tiles.map((t) => (
          <Widget
            key={t.id}
            label={t.title}
            editing={editing}
            onEdit={() => notifications.show({ variant: "default", title: `Edit ${t.title}` })}
            onMove={(d) => move(t.id, d)}
            onRemove={() => remove(t)}
          >
            <p className="text-subtitle2 group-data-editing/widget:pr-28">{t.title}</p>
            <p className="text-h5">{t.value}</p>
            <p className="text-body2 text-text-secondary">{t.note}</p>
          </Widget>
        ))}
      </div>
    </div>
  );
}
