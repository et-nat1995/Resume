"use client";

import { useEffect, useRef } from "react";
import { PixelButton } from "@/components/atoms/pixel-button";
import { openDialog } from "@/components/atoms/pixel-dialog";
import { GardenEngine } from "@/garden/engine";
import { CrowdedGarden } from "./crowded-garden";
import styles from "./garden-stage.module.css";

const findAll = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];

/** The living backdrop. It is decoration: the whole story reads without it. */
export function GardenStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const crowded = useRef<HTMLDialogElement>(null);
  const engine = useRef<GardenEngine>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const garden = new GardenEngine(canvas.current, findAll("[data-chapter]"), findAll("[data-skill]"), () =>
      openDialog(crowded.current),
    );
    engine.current = garden;
    return () => garden.destroy();
  }, []);

  return (
    <>
      <div className={styles.backdrop} aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <PixelButton tone="cream" className={styles.plant} onClick={() => engine.current?.plantAnywhere()}>
        Plant a cactus
      </PixelButton>
      <CrowdedGarden ref={crowded} onClear={() => engine.current?.clearPlants()} />
    </>
  );
}
