export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  pdfUrl?: string;
  description?: string;
};

export const certificates: Certificate[] = [
  {
    id: 'aws-ec2',
    title: 'Build with Amazon EC2',
    issuer: 'AWS Training & Certification',
    date: 'November 17, 2026',
    category: 'Cloud',
    image: '/certificates/ec2-preview.png',
    pdfUrl: '/certificates/EC2.pdf',
    description: 'Completion certificate for Build with Amazon EC2.',
  },
  {
    id: 'aws-s3-data-protection',
    title: 'Securing and Protecting Your Data in Amazon Simple Storage Service (Amazon S3)',
    issuer: 'AWS Training & Certification',
    date: 'November 17, 2026',
    category: 'Cloud',
    image: '/certificates/s3-hehe-preview.png',
    pdfUrl: '/certificates/S3%20HEHE.pdf',
    description: 'Completion certificate for securing and protecting data in Amazon S3.',
  },
  {
    id: 'aws-security-monitoring-alerting',
    title: 'AWS Security Best Practices: Monitoring and Alerting',
    issuer: 'AWS Training & Certification',
    date: 'November 17, 2026',
    category: 'Security',
    image: '/certificates/s3-preview.png',
    pdfUrl: '/certificates/S3.pdf',
    description: 'Completion certificate for AWS security best practices in monitoring and alerting.',
  },
  {
    id: 'aws-educate-compute',
    title: 'Getting Started with Compute',
    issuer: 'AWS Educate',
    date: '—',
    category: 'Badge',
    image: '/certificates/aws-educate-getting-started-with-compute-training-b.png',
    description: 'AWS Educate badge for getting started with compute.',
  },
  {
    id: 'aws-educate-storage',
    title: 'Getting Started with Storage',
    issuer: 'AWS Educate',
    date: '—',
    category: 'Badge',
    image: '/certificates/aws-educate-getting-started-with-storage-training-b.png',
    description: 'AWS Educate badge for getting started with storage.',
  },
  {
    id: 'fortinet-nse2',
    title: 'Introduction to Next Generation Firewall 1.0',
    issuer: 'Fortinet Training Institute',
    date: 'November 11, 2026',
    category: 'Cybersecurity',
    image: '/certificates/nse2-preview.png',
    pdfUrl: '/certificates/NSE2.pdf',
    description: 'Course completion certificate for Introduction to Next Generation Firewall 1.0.',
  },
];
