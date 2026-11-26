'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { Certificate } from '@/lib/certificates-data';
import styles from './certificates-section.module.css';

interface CertificatePreviewModalProps {
  certificate: Certificate | null;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}

export function CertificatePreviewModal({
  certificate,
  index,
  total,
  onClose,
  onNavigate,
}: CertificatePreviewModalProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isShown, setIsShown] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const isOpen = certificate !== null;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    setIsClosing(false);
    setIsShown(false);
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    const enterFrame = window.requestAnimationFrame(() => setIsShown(true));
    closeButtonRef.current?.focus();

    return () => {
      window.cancelAnimationFrame(enterFrame);
      previouslyFocusedRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    if (isClosing) return;

    setIsClosing(true);
    setIsShown(false);

    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => onClose(), 180);
  }, [isClosing, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, handleClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (!certificate || !isMounted) return null;

  const isVisible = isShown && !isClosing;

  return createPortal(
    <div
      className={`${styles.modalBackdrop} ${isVisible ? styles.modalBackdropVisible : ''}`}
      onClick={handleClose}
      role="presentation"
    >
      <div
        ref={modalRef}
        className={`${styles.modal} ${isVisible ? styles.modalVisible : ''}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-preview-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close certificate preview"
          className={styles.closeButton}
        >
          <X className="h-4 w-4" />
        </button>

        <div className={styles.modalPreview}>
          <img
            key={certificate.id}
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            className={styles.modalImage}
          />
        </div>

        <div className={styles.modalDetails}>
          <span className={styles.category}>{certificate.category}</span>
          <h3 id="certificate-preview-title" className={styles.modalTitle}>
            {certificate.title}
          </h3>

          {certificate.description && (
            <p className={styles.modalDescription}>{certificate.description}</p>
          )}

          <div className={styles.detailList}>
            <div className={styles.detailItem}>
              <span>Issued by</span>
              <strong>{certificate.issuer}</strong>
            </div>
            <div className={styles.detailItem}>
              <span>Date issued</span>
              <strong>{certificate.date}</strong>
            </div>
            <div className={styles.detailItem}>
              <span>Category</span>
              <strong>{certificate.category}</strong>
            </div>
          </div>

          <div className={styles.modalActions}>
            {certificate.pdfUrl && (
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pdfButton}
              >
                Open original PDF
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {total > 1 && (
              <div className={styles.modalNav}>
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  aria-label="Previous certificate"
                  className={styles.navButton}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className={styles.navCount}>
                  {index + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  aria-label="Next certificate"
                  className={styles.navButton}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
