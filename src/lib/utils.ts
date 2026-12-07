import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Prefix app paths for native `<a href>` (ProjectCard, NavBar). Next.js Link already uses basePath. */
export function withBasePath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  if (!base || !path.startsWith("/") || path.startsWith("//")) {
    return path
  }
  if (path === base || path.startsWith(`${base}/`)) {
    return path
  }
  return `${base}${path}`
}
