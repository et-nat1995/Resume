import type { RefObject } from "react";
import { PixelButton } from "@/components/atoms/pixel-button";
import { PixelDialog } from "@/components/atoms/pixel-dialog";
import { ContactLinks } from "@/components/molecules/contact-links";
import { crowdedGarden } from "@/content/crowded-garden";
import styles from "./crowded-garden.module.css";

type CrowdedGardenProps = { ref: RefObject<HTMLDialogElement | null>; onClear: () => void };

/** Meets visitors who fill the garden with cacti, and sends them to Tamir instead. */
export function CrowdedGarden({ ref, onClear }: CrowdedGardenProps) {
  const close = () => ref.current?.close();
  const clear = () => {
    onClear();
    close();
  };

  return (
    <PixelDialog ref={ref} title={crowdedGarden.title}>
      <p className={styles.body}>{crowdedGarden.body}</p>
      <ContactLinks />
      <div className={styles.actions}>
        <PixelButton tone="cream" onClick={clear}>
          {crowdedGarden.clear}
        </PixelButton>
        <PixelButton tone="cream" onClick={close}>
          {crowdedGarden.close}
        </PixelButton>
      </div>
    </PixelDialog>
  );
}
