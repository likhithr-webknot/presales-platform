import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatStageLabel(stage: string) {
  return stage
    .replace('stage_', 'Stage ')
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (value) => value.toUpperCase());
}
