'use client';

import { useEffect, useRef, useState } from 'react';
import { logger } from '@/lib/logger';

type CopyStatus = 'idle' | 'copied' | 'error';

export function useDocxDocument(file: string, fileName: string) {
  const [docxBuffer, setDocxBuffer] = useState<ArrayBuffer | null>(null);
  const [wordCount, setWordCount] = useState(0);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const docxRenderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadDocx() {
      setIsLoading(true);
      setLoadError(null);
      setDocxBuffer(null);
      setWordCount(0);
      setCopyStatus('idle');

      try {
        const response = await fetch(file, {
          cache: 'no-store',
          headers: {
            Pragma: 'no-cache',
            'Cache-Control': 'no-cache',
          },
        });

        const contentType = response.headers.get('content-type') || '';

        if (!response.ok || contentType.includes('text/html')) {
          if (response.status === 404) {
            throw new Error(
              `DOCX file or API endpoint not found. Verify "${fileName}" is placed in "apps/client/public/documents/".`,
            );
          }
          const rawText = await response.text().catch(() => '');
          throw new Error(
            rawText.startsWith('<!DOCTYPE') || rawText.startsWith('<html')
              ? `Route returned 404 HTML page (${response.status}). Check route path.`
              : rawText || `Request failed (${response.status} ${response.statusText})`,
          );
        }

        const buffer = await response.arrayBuffer();

        if (!buffer.byteLength) {
          throw new Error('Received an empty file buffer (0 bytes).');
        }

        if (!cancelled) setDocxBuffer(buffer);
      } catch (error) {
        if (cancelled) return;
        logger.error('Failed to load DOCX', error);
        setLoadError(error instanceof Error ? error.message : 'Unable to load DOCX file.');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void loadDocx();

    return () => {
      cancelled = true;
    };
  }, [file, fileName]);

  useEffect(() => {
    if (!docxBuffer || !docxRenderRef.current) return;

    const renderContainer = docxRenderRef.current;
    renderContainer.innerHTML = '';

    import('docx-preview')
      .then(async ({ renderAsync }) => {
        await renderAsync(docxBuffer, renderContainer, undefined, {
          className: 'docx-preview-wrapper',
          inWrapper: true,
          ignoreWidth: false,
          ignoreHeight: false,
          experimental: true,
        });

        const documentText = renderContainer.innerText.trim();
        setWordCount(documentText ? documentText.split(/\s+/).length : 0);
      })
      .catch((error) => {
        logger.error('Error rendering DOCX layout', error);
        setLoadError('Failed to format and render DOCX content.');
      });
  }, [docxBuffer]);

  return {
    copyStatus,
    docxRenderRef,
    isLoading,
    loadError,
    setCopyStatus,
    wordCount,
  };
}
