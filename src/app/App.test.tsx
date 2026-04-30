import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

vi.mock('@photo-sphere-viewer/core', () => ({
  Viewer: vi.fn().mockImplementation(() => ({
    destroy: vi.fn(),
    setPanorama: vi.fn()
  }))
}));

describe('游戏界面', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('首次进入显示开始页和作品标题', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: '转身之间' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '开始游戏' })).toBeInTheDocument();
  });

  it('首页展示每位角色的身份介绍', () => {
    render(<App />);

    expect(screen.getByText('林晚晴')).toBeInTheDocument();
    expect(screen.getByText('投资顾问')).toBeInTheDocument();
    expect(screen.getByText('许可')).toBeInTheDocument();
    expect(screen.getByText('舞蹈博主')).toBeInTheDocument();
    expect(screen.getByText('沈若予')).toBeInTheDocument();
    expect(screen.getByText('自由插画师')).toBeInTheDocument();
    expect(screen.getByText('顾南乔')).toBeInTheDocument();
    expect(screen.getByText('酒店运营经理')).toBeInTheDocument();
    expect(screen.getByText('唐小满')).toBeInTheDocument();
    expect(screen.getByText('AI 产品实习生')).toBeInTheDocument();
  });

  it('开始游戏后显示当前章节、对白和选择', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '开始游戏' }));

    expect(screen.getByText('第 0 章')).toBeInTheDocument();
    expect(screen.getByText('邀请函')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /接过许可递来的水果/ })).toBeInTheDocument();
  });

  it('点击选择后推进到下一章并保存进度', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '开始游戏' }));
    await user.click(screen.getByRole('button', { name: /接过许可递来的水果/ }));

    expect(screen.getByText('天台风向')).toBeInTheDocument();
    expect(localStorage.getItem('panorama-romance-save')).toContain('scene-1');
  });

  it('重新开始新周目时保留已解锁结局', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      'panorama-romance-save',
      JSON.stringify({
        currentSceneId: 'scene-7',
        affection: { wanqing: 0, ke: 0, ruoyu: 0, nanqiao: 0, xiaoman: 0 },
        traits: { sincerity: 0, pressure: 0, insight: 0 },
        visitedSceneIds: ['scene-0', 'scene-7'],
        unlockedEndingIds: ['ending-ke']
      })
    );

    render(<App />);
    await user.click(screen.getByRole('button', { name: '开始游戏' }));

    expect(localStorage.getItem('panorama-romance-save')).toContain('ending-ke');
  });
});
