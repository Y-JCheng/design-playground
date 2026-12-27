"use client";

import { useId, useState } from "react";
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "./Button";
import { DialogContent } from "./DialogContent";
import { DialogFooter } from "./DialogFooter";
import { Textarea } from "./Textarea";

export type FeedbackModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** What you are asking, in a sentence. */
  message: string;
  textareaLabel?: string;
  placeholder?: string;
  cancelLabel?: string;
  sendLabel?: string;
  /** Called with the typed text (may be empty: the details are optional). The modal closes after it. */
  onSend: (text: string) => void;
  onCancel?: () => void;
};

/**
 * A small dialog that asks for optional free-text feedback (why a result was not useful, what went wrong
 * with an export). Cancel is the quiet button, Send the one primary action. The text is cleared whenever
 * it closes. Built on DialogContent, so it has the glass panel, the × button and focus trap.
 */
export function FeedbackModal({
  open,
  onOpenChange,
  title,
  message,
  textareaLabel = "Provide more details (optional)",
  placeholder,
  cancelLabel = "Cancel",
  sendLabel = "Send",
  onSend,
  onCancel,
}: FeedbackModalProps) {
  const [text, setText] = useState("");
  const id = useId();
  const close = () => {
    setText("");
    onOpenChange(false);
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setText("");
        onOpenChange(next);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{message}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Label htmlFor={id}>{textareaLabel}</Label>
          <Textarea id={id} value={text} placeholder={placeholder} onChange={(e) => setText(e.target.value)} />
        </div>
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => {
              onCancel?.();
              close();
            }}
          >
            {cancelLabel}
          </Button>
          <Button
            onClick={() => {
              onSend(text);
              close();
            }}
          >
            {sendLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
