import tonesData from '../data/tones.json';

interface TonesData {
  [key: string]: string;
}

const tones: TonesData = tonesData;

export function getToneDescription(tone: string): string | null {
  return tones[tone] || null;
}

export function getMultipleToneDescriptions(toneArray: string[]): string[] {
  return toneArray
    .map(tone => getToneDescription(tone))
    .filter((description): description is string => description !== null);
}

export function combineToneDescriptions(toneArray: string[]): string {
  const descriptions = getMultipleToneDescriptions(toneArray);
  if (descriptions.length === 0) {
    return '';
  }
  if (descriptions.length === 1) {
    return descriptions[0];
  }
  return `Write in a tone that combines the following characteristics: ${descriptions.join(' ')}`;
}

export function getAvailableTones(): string[] {
  return Object.keys(tones);
}

export function getAllTones(): TonesData {
  return { ...tones };
}
