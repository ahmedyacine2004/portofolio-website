'use client';

import { useCallback, useEffect, useRef, useState, type UIEvent } from 'react';
import { logger } from '@/lib/logger';

export function usePdfDocument(file: string) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const mainPreviewRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    let createdUrl: string | null = null;

    async function loadPdf() {
      setIsLoading(true);
      setLoadError(null);
      setPdfUrl(null);
      setNumPages(0);
      setCurrentPage(1);

      try {
        const response = await fetch(file, {
          cache: 'no-store',
          headers: {
            Pragma: 'no-cache',
            'Cache-Control': 'no-cache',
          },
        });

        if (!response.ok) {
          const serverErrorText = await response.text().catch(() => '');
          throw new Error(
            serverErrorText || `Unable to load PDF (${response.status} ${response.statusText})`,
          );
        }

        const buffer = await response.arrayBuffer();

        if (!buffer.byteLength) {
          throw new Error('The PDF response body is empty (0 bytes).');
        }

        if (cancelled) return;

        const blob = new Blob([buffer], { type: 'application/pdf' });
        createdUrl = URL.createObjectURL(blob);
        setPdfUrl(createdUrl);
      } catch (error) {
        if (cancelled) return;
        logger.error('Failed to load PDF', error);
        setLoadError(error instanceof Error ? error.message : 'Unable to load this PDF.');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [file]);

  const handleDocumentLoad = useCallback(({ numPages: loadedPages }: { numPages: number }) => {
    setNumPages(loadedPages);
    setCurrentPage(1);
  }, []);

  const goToPage = useCallback(
    (page: number) => {
      const nextPage = Math.min(Math.max(page, 1), numPages);
      setCurrentPage(nextPage);

      const preview = mainPreviewRef.current;
      const pageElement = preview?.querySelector<HTMLElement>(`[data-page-number="${nextPage}"]`);

      if (preview && pageElement) {
        const previewTop = preview.getBoundingClientRect().top;
        const pageTop = pageElement.getBoundingClientRect().top;
        preview.scrollTo({
          top: preview.scrollTop + pageTop - previewTop - 24,
          behavior: 'smooth',
        });
      }
    },
    [numPages],
  );

  const handlePreviewScroll = useCallback((event: UIEvent<HTMLElement>) => {
    const preview = event.currentTarget;
    const pageMarker = preview.getBoundingClientRect().top + 24;
    const visiblePage = Array.from(
      preview.querySelectorAll<HTMLElement>('[data-page-number]'),
    ).find((page) => page.getBoundingClientRect().bottom >= pageMarker);
    const pageNumber = Number(visiblePage?.dataset.pageNumber);

    if (Number.isInteger(pageNumber) && pageNumber > 0) {
      setCurrentPage((previousPage) => (previousPage === pageNumber ? previousPage : pageNumber));
    }
  }, []);

  return {
    currentPage,
    goToPage,
    handleDocumentLoad,
    handlePreviewScroll,
    isLoading,
    loadError,
    mainPreviewRef,
    numPages,
    pdfUrl,
  };
}
