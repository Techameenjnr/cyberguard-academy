import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function getLevelFromXp(xp: number): number {
  return Math.floor(xp / 500) + 1;
}

export function getXpForNextLevel(xp: number): number {
  const currentLevel = getLevelFromXp(xp);
  return currentLevel * 500;
}

export function getXpProgress(xp: number): number {
  const currentLevelXp = (getLevelFromXp(xp) - 1) * 500;
  const nextLevelXp = getLevelFromXp(xp) * 500;
  return ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}
