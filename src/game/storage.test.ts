import { beforeEach, describe, expect, it } from 'vitest';
import { createInitialGameState } from './engine';
import { clearStoredGame, loadStoredGame, saveStoredGame } from './storage';

describe('本地存档', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('没有存档时返回空值', () => {
    expect(loadStoredGame()).toBeNull();
  });

  it('可以保存并读取游戏状态', () => {
    const state = {
      ...createInitialGameState(),
      currentSceneId: 'scene-3',
      unlockedEndingIds: ['ending-ke']
    };

    saveStoredGame(state);

    expect(loadStoredGame()).toEqual(state);
  });

  it('清除存档后无法继续游戏', () => {
    saveStoredGame(createInitialGameState());
    clearStoredGame();

    expect(loadStoredGame()).toBeNull();
  });

  it('遇到损坏存档时返回空值并清理数据', () => {
    localStorage.setItem('panorama-romance-save', '{bad json');

    expect(loadStoredGame()).toBeNull();
    expect(localStorage.getItem('panorama-romance-save')).toBeNull();
  });
});
