import { useId, type ReactNode, type Ref } from "react";
import { Heading } from "./heading";
import styles from "./pixel-dialog.module.css";

type PixelDialogProps = { ref: Ref<HTMLDialogElement>; title: string; children: ReactNode };

/** A framed window over the garden. A click outside it closes it. */
export function PixelDialog({ ref, title, children }: PixelDialogProps) {
  const titleId = useId();
  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      className={styles.panel}
      aria-labelledby={titleId}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <div className={styles.content}>
        <Heading level={2} size="panel" id={titleId}>
          {title}
        </Heading>
        {children}
      </div>
    </dialog>
  );
}

export function openDialog(dialog: HTMLDialogElement | null) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  dialog.addEventListener("touchmove", holdPage, { passive: false });
  // Browsers focus the first button, which sits at the end. Start at the top instead.
  dialog.focus();
  dialog.scrollTo({ top: 0, behavior: "instant" });
}

/** iPhone Safari can scroll the page behind a window even when CSS locks it, so stop the drag itself. */
function holdPage(event: TouchEvent) {
  const dialog = event.currentTarget as HTMLDialogElement;
  const isZooming = event.touches.length > 1 || (visualViewport?.scale ?? 1) > 1;
  const isInside = event.target !== dialog;
  const scrollsInside = isInside && dialog.scrollHeight > dialog.clientHeight;
  const selection = getSelection();
  const isSelecting = isInside && !selection?.isCollapsed && selection?.containsNode(event.target as Node, true);
  if (!isZooming && !scrollsInside && !isSelecting && event.cancelable) event.preventDefault();
}
