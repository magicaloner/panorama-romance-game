import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PanoramaStage } from './PanoramaStage';
import type { Scene } from '../game/types';
import { Viewer } from '@photo-sphere-viewer/core';

vi.mock('@photo-sphere-viewer/core', () => ({
  Viewer: vi.fn().mockImplementation(() => ({
    destroy: vi.fn()
  }))
}));

const scene: Pick<Scene, 'title' | 'panorama' | 'hotspots'> = {
  title: '邀请函',
  panorama: '/assets/panoramas/scene-0.svg',
  hotspots: []
};

describe('全景舞台', () => {
  it('没有正式 PNG 时显示占位图并跳过全景库加载', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false })
    );

    render(<PanoramaStage scene={scene} />);

    await waitFor(() => {
      expect(Viewer).not.toHaveBeenCalled();
    });
    expect(screen.getByLabelText('邀请函全景图')).toBeInTheDocument();
  });

  it('缺失 PNG 被开发服务器回退成 HTML 时也不会启动全景库', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        headers: new Headers({ 'content-type': 'text/html' })
      })
    );

    render(<PanoramaStage scene={scene} />);

    await waitFor(() => {
      expect(Viewer).not.toHaveBeenCalled();
    });
  });
});
