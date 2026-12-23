'use client';

import { useEffect, useRef, useState } from 'react';

type VisibilityState = {
  near: boolean;
  visible: boolean;
};

type VisibilityListener = (state: VisibilityState) => void;

const visibilityListeners = new Map<HTMLVideoElement, VisibilityListener>();
let visibilityObserver: IntersectionObserver | null = null;

function observeVideo(video: HTMLVideoElement, listener: VisibilityListener) {
  if (typeof IntersectionObserver === 'undefined') {
    listener({ near: true, visible: true });
    return () => {};
  }

  if (!visibilityObserver) {
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const rect = entry.boundingClientRect;
          const visible =
            rect.top < window.innerHeight &&
            rect.bottom > 0 &&
            rect.left < window.innerWidth &&
            rect.right > 0;

          visibilityListeners.get(entry.target as HTMLVideoElement)?.({
            near: entry.isIntersecting,
            visible,
          });
        });
      },
      { rootMargin: '300px 0px', threshold: 0 },
    );
  }

  visibilityListeners.set(video, listener);
  visibilityObserver.observe(video);

  return () => {
    visibilityObserver?.unobserve(video);
    visibilityListeners.delete(video);

    if (visibilityListeners.size === 0) {
      visibilityObserver?.disconnect();
      visibilityObserver = null;
    }
  };
}

type LazyVideoProps = {
  src: string;
  label: string;
  className?: string;
};

export function LazyVideo({ src, label, className = '' }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    return observeVideo(video, (state) => {
      setNear(state.near);
      setVisible(state.visible);
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!near) {
      video.pause();
      video.removeAttribute('src');
      video.load();
      return;
    }

    if (video.getAttribute('src') !== src) {
      video.src = src;
      video.load();
    }

    if (visible) {
      void video.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setHasError(true);
      });
    } else {
      video.pause();
    }
  }, [near, src, visible]);

  return (
    <>
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        className={`block aspect-video w-full bg-muted object-cover ${className}`}
        onError={() => {
          if (near) setHasError(true);
        }}
      />
      {hasError && (
        <span className="absolute inset-0 flex items-center justify-center bg-muted px-2 text-center font-sans text-xs text-muted-foreground">
          Video unavailable
        </span>
      )}
    </>
  );
}
