"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DialogProps = {
  id: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  labelledBy: string;
  placement?: "center" | "drawer";
  children: ReactNode;
};

export function Dialog({ id, open, onOpenChange, labelledBy, placement = "center", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      id={id}
      ref={ref}
      aria-labelledby={labelledBy}
      className="ui-dialog"
      data-placement={placement}
      onClose={() => onOpenChange(false)}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div className="ui-dialog-content">{open ? children : null}</div>
    </dialog>
  );
}
