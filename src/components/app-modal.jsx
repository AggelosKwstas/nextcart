"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

export default function AppModal({
  trigger,
  title,
  description,
  children,
  onSubmit = () => {},
  submitText = "Save",
  cancelText = "Cancel",
  open,
  onOpenChange,
  isSubmitLoading = false,
  hideActionButtons = false,
  controlled = false,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} suppressHydrationWarning>
      {!controlled && trigger && (
        <DialogTrigger asChild>{trigger}</DialogTrigger>
      )}

      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>

          <div className="py-4">{children}</div>

          {!hideActionButtons && (
            <DialogFooter>
              <DialogClose asChild>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitLoading}
                >
                  {cancelText}
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isSubmitLoading}>
                {isSubmitLoading ? (
                  <>
                    <Spinner />
                    Please wait...
                  </>
                ) : (
                  submitText
                )}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
