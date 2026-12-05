import type { StaticImageData } from 'next/image';

import awsCertificate from '@/assets/images/certificates/aws-certificate.png';
import googleCertificate from '@/assets/images/certificates/google-it-certificate.png';
import metaCertificate from '@/assets/images/certificates/meta-certificate.png';
import mongoCertificate from '@/assets/images/certificates/mongodb-certificate.png';
import oracleCertificate from '@/assets/images/certificates/oracle-certificate.png';

export interface CertificationRecord {
  provider: string;
  title: string;
  issued: string;
  image: StaticImageData;
}

export const certifications: CertificationRecord[] = [
  {
    provider: 'Amazon Web Services',
    title: 'AWS Certified Developer Associate',
    issued: 'Issued May 15, 2024 · Expires May 15, 2027',
    image: awsCertificate,
  },
  {
    provider: 'Oracle',
    title: 'Oracle Database SQL Fundamentals',
    issued: 'Issued May 25, 2024',
    image: oracleCertificate,
  },
  {
    provider: 'MongoDB University',
    title: 'MongoDB Certified Developer',
    issued: 'Issued May 31, 2024',
    image: mongoCertificate,
  },
  {
    provider: 'Meta',
    title: 'Meta Front-End Developer Professional Certificate',
    issued: 'Issued April 26, 2025',
    image: metaCertificate,
  },
  {
    provider: 'Google',
    title: 'Google IT Automation with Python Professional Certificate',
    issued: 'Issued May 12, 2025',
    image: googleCertificate,
  },
];
