"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CloseIcon } from "@/components/shared/Icons";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const Modal = DialogPrimitive.Root;
export const ModalTrigger = DialogPrimitive.Trigger;

export function ModalContent({
  children,
  className,
  title,
  description,
}: {
  children: ReactNode;
  className?: string;
  title: string;
  description?: string;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-50 bg-obsidian/60 backdrop-blur-[2px] data-[state=open]:animate-[fade_0.15s_ease-out]"
      />
      <DialogPrimitive.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2",
          "bg-smoke border border-taupe p-6 sm:p-8",
          "max-h-[92vh] overflow-y-auto",
          "data-[state=open]:animate-[pop_0.2s_ease-out]",
          className
        )}
      >
        <div className="flex items-start justify-between gap-4 pr-6">
          <div className="space-y-1">
            <DialogPrimitive.Title className="heading-sm text-charcoal">
              {title}
            </DialogPrimitive.Title>
            {description && (
              <DialogPrimitive.Description className="caption text-stone">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>
          <DialogPrimitive.Close
            aria-label="Close"
            className="rounded-sm p-1 text-stone transition-colors hover:text-charcoal"
          >
            <CloseIcon className="h-5 w-5" />
          </DialogPrimitive.Close>
        </div>
        <div className="mt-5">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
