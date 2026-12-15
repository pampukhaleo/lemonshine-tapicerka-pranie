import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// Zdjęcie z repo (z ukośnikiem albo bez) albo pełny adres z panelu.
export const adresZdjecia = (u?: string) => (!u ? '/placeholder.svg' : /^(https?:|data:)/.test(u) ? u : `/${u.replace(/^\/+/, '')}`);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
