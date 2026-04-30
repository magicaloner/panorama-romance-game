import { describe, expect, it } from 'vitest';
import {
  applyChoice,
  createInitialGameState,
  getAvailableChoices,
  getEnding,
  unlockEnding
} from './engine';
import { scenes } from './scenes';

describe('剧情状态引擎', () => {
  it('新游戏从邀请函开始，并初始化全部数值', () => {
    const state = createInitialGameState();

    expect(state.currentSceneId).toBe('scene-0');
    expect(state.affection.wanqing).toBe(0);
    expect(state.affection.ke).toBe(0);
    expect(state.affection.ruoyu).toBe(0);
    expect(state.affection.nanqiao).toBe(0);
    expect(state.affection.xiaoman).toBe(0);
    expect(state.traits.sincerity).toBe(0);
    expect(state.traits.pressure).toBe(0);
    expect(state.traits.insight).toBe(0);
    expect(state.visitedSceneIds).toEqual(['scene-0']);
  });

  it('应用选择后会推进章节并累加好感与主角状态', () => {
    const initial = createInitialGameState();
    const next = applyChoice(initial, scenes, 'scene-0-ke-fruit');

    expect(next.currentSceneId).toBe('scene-1');
    expect(next.affection.ke).toBe(2);
    expect(next.traits.sincerity).toBe(1);
    expect(next.visitedSceneIds).toEqual(['scene-0', 'scene-1']);
  });

  it('只返回满足条件的选择', () => {
    const state = {
      ...createInitialGameState(),
      currentSceneId: 'scene-6',
      traits: { sincerity: 5, pressure: 1, insight: 4 }
    };

    const choices = getAvailableChoices(state, scenes);

    expect(choices.map((choice) => choice.id)).toContain('scene-6-control-room');
  });

  it('洞察和真诚足够时进入隐藏结局', () => {
    const state = {
      ...createInitialGameState(),
      currentSceneId: 'scene-7',
      traits: { sincerity: 8, pressure: 2, insight: 7 }
    };

    expect(getEnding(state, scenes, 'scene-7-truth')?.id).toBe('ending-hidden');
  });

  it('压力过高时进入独处结局', () => {
    const state = {
      ...createInitialGameState(),
      currentSceneId: 'scene-7',
      affection: { wanqing: 7, ke: 7, ruoyu: 7, nanqiao: 7, xiaoman: 7 },
      traits: { sincerity: 2, pressure: 9, insight: 2 }
    };

    expect(getEnding(state, scenes, 'scene-7-alone')?.id).toBe('ending-alone');
  });

  it('压力过高时即使选择心动对象也进入独处结局', () => {
    const state = {
      ...createInitialGameState(),
      currentSceneId: 'scene-7',
      affection: { wanqing: 2, ke: 9, ruoyu: 3, nanqiao: 4, xiaoman: 5 },
      traits: { sincerity: 4, pressure: 8, insight: 2 }
    };

    expect(getEnding(state, scenes, 'scene-7-choose')?.id).toBe('ending-alone');
  });

  it('解锁结局时不会重复记录', () => {
    const state = createInitialGameState();
    const once = unlockEnding(state, 'ending-ke');
    const twice = unlockEnding(once, 'ending-ke');

    expect(twice.unlockedEndingIds).toEqual(['ending-ke']);
  });
});
