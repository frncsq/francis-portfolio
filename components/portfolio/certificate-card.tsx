import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Certificate } from '@/lib/certificates-data';
import styles from './certificates-section.module.css';

interface CertificateCardProps {
  certificate: Certificate;
  index: number;
  onOpen: () => void;
}

export function CertificateCard({ certificate, index, onOpen }: CertificateCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={onOpen}
      style={{ '--certificate-delay': `${index * 70}ms` } as CSSProperties}
      aria-label={`View ${certificate.title} certificate`}
    >
      <span className={styles.thumbnail}>
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate preview`}
          className={styles.image}
          loading="lazy"
        />
      </span>

      <span className={styles.cardBody}>
        <span className={styles.category}>{certificate.category}</span>
        <span className={styles.title}>{certificate.title}</span>
        <span className={styles.issuer}>{certificate.issuer}</span>

        <span className={styles.cardFooter}>
          <span className={styles.date}>{certificate.date}</span>
          <span className={styles.viewButton}>
            View Certificate
            <ArrowUpRight className={styles.viewIcon} />
          </span>
        </span>
      </span>
    </button>
  );
}
