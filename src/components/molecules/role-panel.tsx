"use client";

import { useId, useRef } from "react";
import { Heading } from "@/components/atoms/heading";
import { PixelButton } from "@/components/atoms/pixel-button";
import type { Role } from "@/content/types";
import styles from "./role-panel.module.css";

/** A button that opens the full story of a job. The text is in the page for search engines. */
export function RolePanel({ role }: { role: Role }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const open = () => {
    dialog.current?.showModal();
    // Browsers focus the first button, which sits at the end. Start at the top instead.
    dialog.current?.focus();
    dialog.current?.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <>
      <PixelButton onClick={open}>See what I delivered</PixelButton>
      <dialog
        ref={dialog}
        tabIndex={-1}
        className={styles.panel}
        aria-labelledby={titleId}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className={styles.content}>
          <Heading level={2} size="panel" id={titleId}>
            {role.company}
          </Heading>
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
        </div>
      </dialog>
    </>
  );
}
