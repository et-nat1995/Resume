"use client";

import { useRef } from "react";
import { PixelButton } from "@/components/atoms/pixel-button";
import { openDialog, PixelDialog } from "@/components/atoms/pixel-dialog";
import type { Role } from "@/content/types";
import styles from "./role-panel.module.css";

/** A button that opens the full story of a job. The text is in the page for search engines. */
export function RolePanel({ role }: { role: Role }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <PixelButton onClick={() => openDialog(dialog.current)}>See what I delivered</PixelButton>
      <PixelDialog ref={dialog} title={role.company}>
        <p className={styles.position}>
          {role.title}, {role.period}
        </p>
        <ul className={styles.achievements}>
          {role.achievements.map(({ headline, detail }) => (
            <li key={headline}>
              <h3>{headline}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
        <PixelButton onClick={() => dialog.current?.close()}>Back to the garden</PixelButton>
      </PixelDialog>
    </>
  );
}
