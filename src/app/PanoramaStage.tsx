import { Viewer } from '@photo-sphere-viewer/core';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Scene } from '../game/types';

type PanoramaStageProps = {
  scene: Pick<Scene, 'title' | 'panorama' | 'hotspots'>;
};

export function PanoramaStage({ scene }: PanoramaStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const [viewerPanorama, setViewerPanorama] = useState<string | null>(null);
  const generatedPanorama = useMemo(() => scene.panorama.replace(/\.svg$/i, '.png'), [scene.panorama]);

  useEffect(() => {
    let alive = true;

    async function resolvePanorama() {
      if (!scene.panorama.endsWith('.svg')) {
        setViewerPanorama(scene.panorama);
        return;
      }

      try {
        const response = await fetch(generatedPanorama, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') ?? '';
        setViewerPanorama(alive && response.ok && contentType.startsWith('image/') ? generatedPanorama : null);
      } catch {
        setViewerPanorama(null);
      }
    }

    setViewerPanorama(null);
    void resolvePanorama();

    return () => {
      alive = false;
    };
  }, [generatedPanorama, scene.panorama]);

  useEffect(() => {
    if (!containerRef.current || !viewerPanorama) {
      return;
    }

    viewerRef.current = new Viewer({
      container: containerRef.current,
      panorama: viewerPanorama,
      navbar: false,
      defaultZoomLvl: 4,
      mousewheel: false,
      touchmoveTwoFingers: false
    });

    return () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
  }, [viewerPanorama]);

  return (
    <section className="panorama-stage" aria-label={`${scene.title}全景图`}>
      <div className="panorama-viewer" ref={containerRef} />
      <div className="panorama-fallback" style={{ backgroundImage: `url(${scene.panorama})` }} />
      <div className="scene-hotspots" aria-hidden="true">
        {scene.hotspots.map((hotspot) => (
          <span
            key={hotspot.id}
            style={{
              left: `${yawToLeft(hotspot.yaw)}%`,
              top: `${pitchToTop(hotspot.pitch)}%`
            }}
          >
            {hotspot.label}
          </span>
        ))}
      </div>
    </section>
  );
}

function yawToLeft(yaw: number): number {
  return ((yaw + 180) / 360) * 100;
}

function pitchToTop(pitch: number): number {
  return 50 - pitch * 0.85;
}
