import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Maximize2,
  MoveHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { createCvArtifact } from '../utils/generateCvPdf';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.2;

class ModalErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (!prevProps.open && this.props.open && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError && this.props.open) {
      return (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#101C2C]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={this.props.onClose}
        >
          <div
            className="max-w-md w-full rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 text-center space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AlertCircle className="w-8 h-8 mx-auto text-[var(--steel-blue)]" />
            <p className="text-sm text-[var(--text-secondary)]">
              The CV preview encountered an unexpected error. Please close and try again, or use
              Download CV.
            </p>
            <button
              type="button"
              onClick={this.props.onClose}
              className="btn-steel px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function CvPreviewModalInner({ open, onClose }) {
  const [pdfDoc, setPdfDoc] = useState(null);
  const [blobUrl, setBlobUrl] = useState('');
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [fitMode, setFitMode] = useState('width'); // 'width' | 'page' | 'manual'
  const [loading, setLoading] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  const viewportRef = useRef(null);
  const canvasRef = useRef(null);
  const textLayerRef = useRef(null);
  const renderTaskRef = useRef(null);
  const scrollYRef = useRef(0);

  const handleClose = useCallback(
    (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      onClose();
    },
    [onClose]
  );

  // Lock page scroll only while open, restoring exact scroll position on close
  useEffect(() => {
    if (!open) return undefined;
    scrollYRef.current = window.scrollY || 0;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBodyOverflow || '';
      document.documentElement.style.overflow = prevHtmlOverflow || '';
      try {
        if (Math.abs((window.scrollY || 0) - scrollYRef.current) > 1) {
          window.scrollTo({ top: scrollYRef.current, behavior: 'auto' });
        }
      } catch {
        // Ignore scroll restoration error on older browsers
      }
    };
  }, [open]);

  // Generate PDF once per open (reused for BOTH preview & download)
  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    let createdUrl = '';
    let loadedPdf = null;

    setLoading(true);
    setError('');
    setBlobUrl('');
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    setFitMode(window.innerWidth < 640 ? 'width' : 'page');

    createCvArtifact()
      .then(async (artifact) => {
        if (!active) {
          try {
            URL.revokeObjectURL(artifact.blobUrl);
          } catch {
            // ignore
          }
          return;
        }
        createdUrl = artifact.blobUrl;
        setBlobUrl(artifact.blobUrl);

        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(artifact.arrayBuffer),
        });
        const pdf = await loadingTask.promise;
        if (!active) {
          try {
            Promise.resolve(pdf.destroy()).catch(() => {});
          } catch {
            // ignore
          }
          return;
        }
        loadedPdf = pdf;
        setPdfDoc(pdf);
        setNumPages(pdf.numPages);
      })
      .catch(() => {
        if (active) {
          setError(
            'Unable to generate the CV preview right now. Please try again or use the Download CV button.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }
      } catch {
        // ignore
      }
      if (loadedPdf) {
        try {
          Promise.resolve(loadedPdf.destroy()).catch(() => {});
        } catch {
          // ignore
        }
      }
      if (createdUrl) {
        try {
          URL.revokeObjectURL(createdUrl);
        } catch {
          // ignore
        }
      }
    };
  }, [open, retryKey]);

  // Compute responsive fit scale
  const computeScale = useCallback(async (pdf, pageNum, mode) => {
    const container = viewportRef.current;
    if (!container || !pdf || pdf.destroyed) return null;
    try {
      const page = await pdf.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const paddingX = window.innerWidth < 640 ? 20 : 48;
      const paddingY = 36;
      const availW = Math.max(container.clientWidth - paddingX, 240);
      const availH = Math.max(container.clientHeight - paddingY, 260);

      if (mode === 'width') {
        return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, availW / baseViewport.width));
      }
      if (mode === 'page') {
        const sW = availW / baseViewport.width;
        const sH = availH / baseViewport.height;
        return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min(sW, sH)));
      }
    } catch {
      return null;
    }
    return null;
  }, []);

  // Apply fitMode when container resizes or page/pdf changes
  useEffect(() => {
    if (!open || !pdfDoc || pdfDoc.destroyed || fitMode === 'manual') return undefined;
    let active = true;

    const applyFit = async () => {
      const nextScale = await computeScale(pdfDoc, currentPage, fitMode);
      if (active && nextScale) {
        setZoom(Number(nextScale.toFixed(2)));
      }
    };
    applyFit();

    const onResize = () => applyFit();
    window.addEventListener('resize', onResize);
    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
    };
  }, [open, pdfDoc, currentPage, fitMode, computeScale]);

  // Render active page to HiDPI canvas + selectable text layer
  useEffect(() => {
    if (!open || !pdfDoc || pdfDoc.destroyed || !canvasRef.current) return undefined;
    let cancelled = false;

    const renderPage = async () => {
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }
      } catch {
        // ignore
      }

      setRendering(true);
      try {
        if (pdfDoc.destroyed) return;
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled || pdfDoc.destroyed) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssViewport = page.getViewport({ scale: zoom });
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(cssViewport.width * dpr);
        canvas.height = Math.floor(cssViewport.height * dpr);
        canvas.style.width = `${cssViewport.width}px`;
        canvas.style.height = `${cssViewport.height}px`;

        const renderContext = {
          canvasContext: ctx,
          viewport: cssViewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null,
        };

        const task = page.render(renderContext);
        renderTaskRef.current = task;
        await task.promise;
        if (cancelled || pdfDoc.destroyed) return;

        // Render selectable text layer aligned on top of the canvas
        const textLayerEl = textLayerRef.current;
        if (textLayerEl) {
          textLayerEl.innerHTML = '';
          textLayerEl.style.width = `${cssViewport.width}px`;
          textLayerEl.style.height = `${cssViewport.height}px`;
          try {
            const textContent = await page.getTextContent();
            if (cancelled || pdfDoc.destroyed) return;
            const textLayer = new pdfjsLib.TextLayer({
              textContentSource: textContent,
              container: textLayerEl,
              viewport: cssViewport,
            });
            await textLayer.render();
          } catch {
            // Text layer enhancement is optional; canvas remains crisp and readable
          }
        }
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException' && !cancelled) {
          setError('Could not render this CV page. Please try reloading the preview.');
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    };

    renderPage();
    return () => {
      cancelled = true;
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }
      } catch {
        // ignore
      }
    };
  }, [open, pdfDoc, currentPage, zoom]);

  // Keyboard shortcuts: Escape, Left/Right arrows, +/- zoom
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        handleClose();
      }
      if (e.key === 'ArrowLeft' && currentPage > 1) {
        setCurrentPage((p) => Math.max(1, p - 1));
      }
      if (e.key === 'ArrowRight' && currentPage < numPages) {
        setCurrentPage((p) => Math.min(numPages, p + 1));
      }
      if ((e.key === '+' || e.key === '=') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setFitMode('manual');
        setZoom((z) => Number(Math.min(MAX_ZOOM, z + ZOOM_STEP).toFixed(2)));
      }
      if (e.key === '-' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setFitMode('manual');
        setZoom((z) => Number(Math.max(MIN_ZOOM, z - ZOOM_STEP).toFixed(2)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose, currentPage, numPages]);

  if (!open || typeof document === 'undefined') return null;

  const handleZoomIn = () => {
    setFitMode('manual');
    setZoom((z) => Number(Math.min(MAX_ZOOM, z + ZOOM_STEP).toFixed(2)));
  };

  const handleZoomOut = () => {
    setFitMode('manual');
    setZoom((z) => Number(Math.max(MIN_ZOOM, z - ZOOM_STEP).toFixed(2)));
  };

  const handleFitPage = async () => {
    setFitMode('page');
    if (pdfDoc && !pdfDoc.destroyed) {
      const s = await computeScale(pdfDoc, currentPage, 'page');
      if (s) setZoom(Number(s.toFixed(2)));
    }
  };

  const handleFitWidth = async () => {
    setFitMode('width');
    if (pdfDoc && !pdfDoc.destroyed) {
      const s = await computeScale(pdfDoc, currentPage, 'width');
      if (s) setZoom(Number(s.toFixed(2)));
    }
  };

  const handleDownloadExact = () => {
    if (!blobUrl) return;
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'Krisha_Publico_CV.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-5 bg-[#101C2C]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-5xl h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden animate-[heroFadeUp_220ms_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--border-subtle)] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3
                id="cv-modal-title"
                className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] truncate"
              >
                Curriculum Vitae — {siteConfig.brand.fullName}
              </h3>
              <p className="text-[11px] font-ui text-[var(--text-muted)]">
                A4 PDF · Same document used for Preview and Download
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {blobUrl && (
              <a
                href={blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in browser PDF reader"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleDownloadExact}
              disabled={!blobUrl || loading}
              className="btn-steel inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close preview"
              title="Close preview"
              className="relative z-20 p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 pointer-events-none" />
            </button>
          </div>
        </div>

        {/* Viewer Controls Toolbar */}
        {!loading && !error && numPages > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] shrink-0">
            {/* Page Navigation */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                title="Previous page"
                className="p-1.5 sm:p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span
                aria-live="polite"
                className="px-2.5 py-1 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-xs font-ui font-semibold text-[var(--text-primary)] whitespace-nowrap"
              >
                Page {currentPage} of {numPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                disabled={currentPage >= numPages}
                aria-label="Next page"
                title="Next page"
                className="p-1.5 sm:p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Zoom & Fit Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                title="Zoom out"
                className="p-1.5 sm:p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="min-w-[3.25rem] text-center text-xs font-ui font-semibold text-[var(--text-secondary)]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                title="Zoom in"
                className="p-1.5 sm:p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <div className="h-5 w-px bg-[var(--border-subtle)] mx-0.5 hidden sm:block" />

              <button
                type="button"
                onClick={handleFitPage}
                title="Fit to page"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-ui font-semibold transition-colors cursor-pointer ${
                  fitMode === 'page'
                    ? 'btn-steel border-transparent'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--steel-blue)]'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Fit Page</span>
              </button>
              <button
                type="button"
                onClick={handleFitWidth}
                title="Fit to width"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-ui font-semibold transition-colors cursor-pointer ${
                  fitMode === 'width'
                    ? 'btn-steel border-transparent'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--steel-blue)]'
                }`}
              >
                <MoveHorizontal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Fit Width</span>
              </button>
            </div>
          </div>
        )}

        {/* PDF Canvas Viewport */}
        <div
          ref={viewportRef}
          className="flex-1 overflow-auto bg-[#1C3048]/12 dark:bg-[#0B1420] p-3 sm:p-6 flex justify-center items-start"
        >
          {loading ? (
            <div className="my-auto flex flex-col items-center gap-3 text-sm text-[var(--text-secondary)]">
              <Loader2 className="w-7 h-7 animate-spin text-[var(--steel-blue)]" />
              <span>Preparing your A4 Curriculum Vitae...</span>
            </div>
          ) : error ? (
            <div className="my-auto max-w-md rounded-2xl navy-card p-6 text-center space-y-3">
              <AlertCircle className="w-8 h-8 mx-auto text-[var(--steel-blue)]" />
              <p className="text-sm text-[var(--text-secondary)]">{error}</p>
              <button
                type="button"
                onClick={() => setRetryKey((k) => k + 1)}
                className="btn-steel px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="relative shadow-2xl rounded-sm bg-white mx-auto overflow-hidden">
              <canvas ref={canvasRef} className="block" />
              <div
                ref={textLayerRef}
                className="pdf-text-layer absolute inset-0 overflow-hidden opacity-25 select-text pointer-events-auto leading-none"
              />
              {rendering && (
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#101C2C]/80 text-[#F4F6F8] text-[10px] font-ui flex items-center gap-1.5">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Rendering...
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function CvPreviewModal(props) {
  return (
    <ModalErrorBoundary open={props.open} onClose={props.onClose}>
      <CvPreviewModalInner {...props} />
    </ModalErrorBoundary>
  );
}
