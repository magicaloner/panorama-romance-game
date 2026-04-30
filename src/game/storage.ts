import type { GameState } from './types';

const saveKey = 'panorama-romance-save';

export function loadStoredGame(): GameState | null {
  const raw = localStorage.getItem(saveKey);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as GameState;
  } catch {
    localStorage.removeItem(saveKey);
    return null;
  }
}

export function saveStoredGame(state: GameState): void {
  localStorage.setItem(saveKey, JSON.stringify(state));
}

export function clearStoredGame(): void {
  localStorage.removeItem(saveKey);
}
