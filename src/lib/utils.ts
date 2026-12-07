import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export type ImageAsset = string | { src: string };

export function getImgSrc(img: ImageAsset): string {
  return typeof img === "string" ? img : img.src;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
