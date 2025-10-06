// src/hooks/useTokyo.ts
import { useMenu } from "./layout/useMenu";
import { useCursor } from "./layout/useCursor";
import { useDataImages } from "./layout/useDataImages";
import { usePortfolios } from "./layout/usePortfolios";
import { usePreloader } from "./layout/usePreloader";
import { useImgToSvg } from "./layout/useImgToSvg";
import { usePopup } from "./layout/usePopup";
import { useProgress } from "./layout/useProgress";
import { useCounter } from "./layout/useCounter";
import { useOwl } from "./layout/useOwl";

export function useTokyo() {
  useMenu();
  useCursor();
  useDataImages();
  usePortfolios();
  usePreloader();
  useImgToSvg();
  usePopup();
  useProgress();
  useCounter();
  useOwl();
  // Add any other initializers here
}
