"use client";

import { useRef } from "react";
import { PixelButton } from "@/components/atoms/pixel-button";
import { openDialog, PixelDialog } from "@/components/atoms/pixel-dialog";
import { RoleStory } from "@/components/molecules/role-story";
import type { Role } from "@/content/types";

/** A button that opens the full story of a job. The text is in the page for search engines. */
export function RolePanel({ role }: { role: Role }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <PixelButton onClick={() => openDialog(dialog.current)}>See what I delivered</PixelButton>
      <PixelDialog ref={dialog} title={role.company}>
        <RoleStory role={role} />
        <PixelButton onClick={() => dialog.current?.close()}>Back to the garden</PixelButton>
      </PixelDialog>
    </>
  );
}
