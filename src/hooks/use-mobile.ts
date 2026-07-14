"use client";
import { useMediaQuery } from "./use-media-query";

export function useMobile(): boolean {
  return useMediaQuery("(max-width: 767px)");
}

export function useIsTouch(): boolean {
  return useMediaQuery("(pointer: coarse)");
}
