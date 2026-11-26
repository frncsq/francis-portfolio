'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { certificates } from '@/lib/certificates-data';
import { CertificateCard } from './certificate-card';
import { CertificatePreviewModal } from './certificate-preview-modal';
import styles from './certificates-section.module.css';

export function CertificatesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const closePreview = useCallback(() => setActiveIndex(null), []);

  const navigatePreview = useCallback((direction: number) => {
    setActiveIndex((current) => {
      if (current === null || certificates.length === 0) return current;
      return (current + direction + certificates.length) % certificates.length;
    });
  }, []);

  const activeCertificate = activeIndex === null ? null : certificates[activeIndex] ?? null;

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className={`${styles.section} py-20 px-4 bg-background`}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
            Certificates &amp; Achievements
          </h2>
          <p className={styles.subtitle}>
            Continuous learning and professional development through courses, training, and
            certifications.
          </p>
        </div>

        {certificates.length === 0 ? (
          <div className={styles.emptyState} data-visible={isVisible}>
            <Award className={styles.emptyIcon} />
            <p>Certificates will be added here as they become available.</p>
          </div>
        ) : (
          <div className={styles.grid} data-visible={isVisible}>
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                index={index}
                onOpen={() => setActiveIndex(index)}
              />
            ))}
          </div>
        )}
      </div>

      <CertificatePreviewModal
        certificate={activeCertificate}
        index={activeIndex ?? 0}
        total={certificates.length}
        onClose={closePreview}
        onNavigate={navigatePreview}
      />
    </section>
  );
}
