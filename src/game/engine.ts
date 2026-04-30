import { endingMap } from './endings';
import type { CharacterId, Choice, GameState, Scene, StatEffects, StatKey } from './types';

const characterIds: CharacterId[] = ['wanqing', 'ke', 'ruoyu', 'nanqiao', 'xiaoman'];

export function createInitialGameState(): GameState {
  return {
    currentSceneId: 'scene-0',
    affection: {
      wanqing: 0,
      ke: 0,
      ruoyu: 0,
      nanqiao: 0,
      xiaoman: 0
    },
    traits: {
      sincerity: 0,
      pressure: 0,
      insight: 0
    },
    visitedSceneIds: ['scene-0'],
    unlockedEndingIds: []
  };
}

export function getCurrentScene(state: GameState, allScenes: Scene[]): Scene {
  const scene = allScenes.find((item) => item.id === state.currentSceneId);

  if (!scene) {
    throw new Error(`找不到剧情章节：${state.currentSceneId}`);
  }

  return scene;
}

export function getAvailableChoices(state: GameState, allScenes: Scene[]): Choice[] {
  return getCurrentScene(state, allScenes).choices.filter((choice) => matchesConditions(state, choice));
}

export function applyChoice(state: GameState, allScenes: Scene[], choiceId: string): GameState {
  const scene = getCurrentScene(state, allScenes);
  const choice = scene.choices.find((item) => item.id === choiceId);

  if (!choice) {
    throw new Error(`当前章节不存在选择：${choiceId}`);
  }

  if (!matchesConditions(state, choice)) {
    throw new Error(`选择条件尚未满足：${choiceId}`);
  }

  const withEffects = applyEffects(state, choice.effects);

  if (choice.endingId) {
    const ending = getEnding(withEffects, allScenes, choice.id);
    return ending ? unlockEnding(withEffects, ending.id) : withEffects;
  }

  if (!choice.nextScene) {
    return withEffects;
  }

  return {
    ...withEffects,
    currentSceneId: choice.nextScene,
    visitedSceneIds: withEffects.visitedSceneIds.includes(choice.nextScene)
      ? withEffects.visitedSceneIds
      : [...withEffects.visitedSceneIds, choice.nextScene]
  };
}

export function getEnding(state: GameState, allScenes: Scene[], choiceId: string) {
  const scene = getCurrentScene(state, allScenes);
  const choice = scene.choices.find((item) => item.id === choiceId);

  if (!choice?.endingId) {
    return undefined;
  }

  if (choice.endingId === 'ending-alone' || state.traits.pressure >= 8) {
    return endingMap['ending-alone'];
  }

  if (choice.endingId === 'best-character') {
    const bestCharacter = getBestCharacter(state);
    return endingMap[`ending-${bestCharacter}`];
  }

  if (choice.endingId === 'ending-hidden' && !matchesConditions(state, choice)) {
    return undefined;
  }

  return endingMap[choice.endingId];
}

export function unlockEnding(state: GameState, endingId: string): GameState {
  if (state.unlockedEndingIds.includes(endingId)) {
    return state;
  }

  return {
    ...state,
    unlockedEndingIds: [...state.unlockedEndingIds, endingId]
  };
}

function applyEffects(state: GameState, effects: StatEffects): GameState {
  const next: GameState = {
    ...state,
    affection: { ...state.affection },
    traits: { ...state.traits }
  };

  for (const [key, value] of Object.entries(effects) as [StatKey, number][]) {
    if (characterIds.includes(key as CharacterId)) {
      next.affection[key as CharacterId] = clamp(next.affection[key as CharacterId] + value);
    } else {
      next.traits[key as keyof GameState['traits']] = clamp(next.traits[key as keyof GameState['traits']] + value);
    }
  }

  return next;
}

function matchesConditions(state: GameState, choice: Choice): boolean {
  if (!choice.conditions) {
    return true;
  }

  return Object.entries(choice.conditions).every(([key, minimum]) => getStatValue(state, key as StatKey) >= minimum);
}

function getStatValue(state: GameState, key: StatKey): number {
  if (characterIds.includes(key as CharacterId)) {
    return state.affection[key as CharacterId];
  }

  return state.traits[key as keyof GameState['traits']];
}

function getBestCharacter(state: GameState): CharacterId {
  return characterIds.reduce((best, current) =>
    state.affection[current] > state.affection[best] ? current : best
  );
}

function clamp(value: number): number {
  return Math.max(0, Math.min(10, value));
}
