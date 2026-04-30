import { Compass, Eye, History, Play, RotateCcw, Save, Sparkles, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { characterMap, characters } from '../game/characters';
import { endings, endingMap } from '../game/endings';
import {
  applyChoice,
  createInitialGameState,
  getAvailableChoices,
  getCurrentScene,
  getEnding
} from '../game/engine';
import { scenes } from '../game/scenes';
import { clearStoredGame, loadStoredGame, saveStoredGame } from '../game/storage';
import type { Choice, Ending, GameState } from '../game/types';
import { PanoramaStage } from './PanoramaStage';

type Screen = 'start' | 'game' | 'endings' | 'ending';

export function App() {
  const [state, setState] = useState<GameState>(() => loadStoredGame() ?? createInitialGameState());
  const [screen, setScreen] = useState<Screen>('start');
  const [activeEnding, setActiveEnding] = useState<Ending | null>(null);
  const scene = useMemo(() => getCurrentScene(state, scenes), [state]);
  const availableChoices = useMemo(() => getAvailableChoices(state, scenes), [state]);
  const hasStoredGame = loadStoredGame() !== null;

  function startGame() {
    const stored = loadStoredGame();
    const fresh = {
      ...createInitialGameState(),
      unlockedEndingIds: stored?.unlockedEndingIds ?? state.unlockedEndingIds
    };
    setState(fresh);
    setActiveEnding(null);
    saveStoredGame(fresh);
    setScreen('game');
  }

  function continueGame() {
    const stored = loadStoredGame();
    if (stored) {
      setState(stored);
    }
    setActiveEnding(null);
    setScreen('game');
  }

  function resetGame() {
    clearStoredGame();
    const fresh = createInitialGameState();
    setState(fresh);
    setActiveEnding(null);
    setScreen('start');
  }

  function choose(choice: Choice) {
    const ending = getEnding(state, scenes, choice.id);
    const next = applyChoice(state, scenes, choice.id);
    setState(next);
    saveStoredGame(next);

    if (ending) {
      setActiveEnding(ending);
      setScreen('ending');
      return;
    }

    setScreen('game');
  }

  if (screen === 'start') {
    return (
      <main className="start-shell">
        <section className="start-copy" aria-labelledby="game-title">
          <p className="eyebrow">360 度全景剧情游戏</p>
          <h1 id="game-title">转身之间</h1>
          <p className="lead">
            你站在一场城市灵感实验的中央。每一次转身，都有人递来一句没说完的话。
          </p>
          <div className="start-actions">
            <button className="primary-action" onClick={startGame}>
              <Play size={18} />
              开始游戏
            </button>
            <button className="ghost-action" onClick={continueGame} disabled={!hasStoredGame}>
              <Save size={18} />
              继续游戏
            </button>
            <button className="ghost-action" onClick={() => setScreen('endings')}>
              <History size={18} />
              结局回放
            </button>
          </div>
        </section>
        <section className="start-orbit" aria-label="角色关系预览">
          {characters.map((character, index) => (
            <article className={`orbit-card orbit-card-${index}`} key={character.id}>
              <span style={{ background: character.color }} />
              <strong>{character.name}</strong>
              <em>{character.role}</em>
              <small>{character.tone}</small>
            </article>
          ))}
        </section>
      </main>
    );
  }

  if (screen === 'endings') {
    return (
      <main className="archive-shell">
        <header className="archive-header">
          <div>
            <p className="eyebrow">Archive</p>
            <h1>结局回放</h1>
          </div>
          <button className="ghost-action" onClick={() => setScreen('start')}>
            返回
          </button>
        </header>
        <section className="ending-grid">
          {endings.map((ending) => {
            const unlocked = state.unlockedEndingIds.includes(ending.id);
            return (
              <article className={unlocked ? 'ending-card unlocked' : 'ending-card'} key={ending.id}>
                <span>{unlocked ? '已解锁' : '未解锁'}</span>
                <h2>{unlocked ? ending.title : '？？？'}</h2>
                <p>{unlocked ? ending.summary : '继续推进剧情，找到这一段关系的答案。'}</p>
              </article>
            );
          })}
        </section>
      </main>
    );
  }

  if (screen === 'ending' && activeEnding) {
    return (
      <main className="ending-shell">
        <PanoramaStage scene={{ ...scene, panorama: activeEnding.image }} />
        <section className="ending-panel">
          <p className="eyebrow">Ending</p>
          <h1>{activeEnding.title}</h1>
          <p>{activeEnding.summary}</p>
          <div className="start-actions">
            <button className="primary-action" onClick={startGame}>
              <RotateCcw size={18} />
              重新开始
            </button>
            <button className="ghost-action" onClick={() => setScreen('endings')}>
              <History size={18} />
              结局回放
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="game-shell">
      <PanoramaStage scene={scene} />
      <header className="hud">
        <div>
          <p>{scene.chapter}</p>
          <h1>{scene.title}</h1>
        </div>
        <div className="hud-actions">
          <button className="icon-button" onClick={() => setScreen('endings')} aria-label="打开结局回放">
            <History size={18} />
          </button>
          <button className="icon-button" onClick={resetGame} aria-label="清除存档并返回开始页">
            <Trash2 size={18} />
          </button>
        </div>
      </header>
      <aside className="status-panel" aria-label="状态面板">
        <h2>
          <Sparkles size={16} />
          心动刻度
        </h2>
        {characters.map((character) => (
          <div className="meter" key={character.id}>
            <span>{character.name}</span>
            <div>
              <i style={{ width: `${state.affection[character.id] * 10}%`, background: character.color }} />
            </div>
            <b>{state.affection[character.id]}</b>
          </div>
        ))}
        <div className="trait-row">
          <span>真诚 {state.traits.sincerity}</span>
          <span>压力 {state.traits.pressure}</span>
          <span>洞察 {state.traits.insight}</span>
        </div>
      </aside>
      <section className="dialog-panel" aria-label="剧情对白">
        <div className="hotspot-strip">
          <span>
            <Compass size={15} />
            可观察热点
          </span>
          {scene.hotspots.map((hotspot) => (
            <button key={hotspot.id} title={hotspot.description}>
              <Eye size={14} />
              {hotspot.label}
            </button>
          ))}
        </div>
        <p>{scene.entryText}</p>
        <div className="choice-list">
          {availableChoices.map((choice) => (
            <button key={choice.id} onClick={() => choose(choice)}>
              <strong>{choice.text}</strong>
              <span>{choice.description}</span>
            </button>
          ))}
          {availableChoices.length === 0 ? (
            <button onClick={() => choose(scene.choices.find((choice) => choice.id === 'scene-7-choose')!)}>
              <strong>选择那个最让你想继续靠近的人</strong>
              <span>隐藏条件不足时，回到最真实的心动方向。</span>
            </button>
          ) : null}
        </div>
      </section>
      <footer className="chapter-rail">
        {scenes.map((item) => (
          <span className={state.visitedSceneIds.includes(item.id) ? 'visited' : ''} key={item.id}>
            {item.chapter.replace('第 ', '').replace(' 章', '')}
          </span>
        ))}
      </footer>
    </main>
  );
}
