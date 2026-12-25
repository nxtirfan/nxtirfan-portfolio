export const profile = {
  name: 'M Irfan Al Hakim',
  role: 'Statistics & Data Science\nBackend AI & Cloud',
  location: 'Semarang, Indonesia',
  email: 'irfan@nxtirfan.tech',
  github: 'https://github.com/nxtirfan',
  linkedin: 'https://www.linkedin.com/in/nxtirfan',
  bio: 'Undergraduate in Statistics & Data Science at UNNES. I build backend AI services, deploy cloud infrastructure on AWS, and publish research in explainable machine learning.',
  availability: 'Open to engineering internships, research collaboration, and freelance backend or data work.',
};

export interface MetricItem {
  label: string;
  value: number;
  note: string;
}

export const research = {
  venue: 'SMDS · Vol. 1 No. 1, pp. 22–47',
  period: 'Jul–Sep 2026',
  title:
    'Comparative explainable ensemble learning for flood susceptibility mapping using Sentinel-1-derived flood inventory and multi-source geospatial data',
  subtitle: 'Case study of the Semarang–Demak coastal area, Central Java',
  summary:
    'Benchmarked seven ensemble algorithms against a balanced Sentinel-1 SAR binary flood inventory (March 2024 event) using Google Earth Engine predictors and SHAP interpretability.',
  doi: '10.15294/smds.v1i1.62500',
  url: 'https://journal.unnes.ac.id/journals/smds/article/view/62500',
  authors:
    'M Irfan Al Hakim, T. A. Rofi, T. D. Ferdiansyah, R. C. Alfiansyah, A. A. Al Muhtasib, N. A. S. Harwanti',
  bestModel: 'Random Forest',
  sampleCount: 1870,
  sampleDetail: '935 flood / 935 non-flood',
  metrics: [
    { label: 'Recall', value: 0.932, note: 'Flood class sensitivity' },
    { label: 'ROC-AUC', value: 0.852, note: 'Overall discrimination' },
    { label: 'F1-Score', value: 0.816, note: 'Optimized threshold' },
    { label: 'Accuracy', value: 0.791, note: 'Balanced test split' },
  ] satisfies MetricItem[],
  models: [
    'Random Forest',
    'Extra Trees',
    'Gradient Boosting',
    'XGBoost',
    'LightGBM',
    'CatBoost',
    'Stacking Ensemble',
  ],
  pipeline: [
    { step: '01', label: 'Sentinel-1 SAR', detail: 'Pre/post-event change detection (n = 1,870)' },
    { step: '02', label: 'GEE Predictors', detail: 'Topographic, hydro, meteo & land-cover layers' },
    { step: '03', label: '7 Ensembles', detail: 'RF through Stacking benchmarked side by side' },
    { step: '04', label: 'SHAP Analysis', detail: 'Global feature contribution & risk drivers' },
  ],
};

export const project = {
  name: 'Attendify',
  status: 'Live',
  year: '2026',
  role: 'Team Lead & Cloud/DevOps',
  liveUrl: 'https://attendify-app.xyz',
  repoUrl: 'https://github.com/nxtirfan/attendify',
  archivedRepoUrl: 'https://github.com/nxtirfan/presensi-gps-selfie',
  summary:
    'Cloud-deployed GPS & selfie attendance platform for schools (Admin, Teacher, Student roles). Successor to the archived PresensiGPS project, rebuilt with canonical migrations, leave-approval workflows, map monitoring, and automated daily absence scheduling.',
  highlights: [
    'Deployed on AWS EC2 (t3.micro, Amazon Linux 2023, ap-southeast-2) behind Nginx, PHP-FPM, MariaDB 10.5, and Let’s Encrypt TLS on attendify-app.xyz.',
    'Zero-SSH administration through AWS Systems Manager (SSM) with Security Group restricted exclusively to ports 80 and 443.',
    'Automated logical mysqldump backups to Amazon S3, 20 GB EBS volume snapshots, and CloudWatch CPU/memory monitoring across four log groups.',
  ],
  stack: ['Laravel 10', 'MariaDB', 'Blade', 'Leaflet', 'Vite 5', 'AWS EC2', 'S3', 'CloudWatch', 'SSM', 'Nginx'],
};

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export const experience: ExperienceItem[] = [
  {
    period: 'Jul – Oct 2026',
    role: 'Backend AI Engineering Intern',
    org: 'FlyRank',
    summary:
      'Built backend services covering REST APIs, database integration, authentication, containerization, and AI API integration. Applied modern backend workflows and AI-assisted tooling to accelerate implementation and technical documentation.',
  },
  {
    period: 'Aug 2026',
    role: 'Data Validation Officer, Economic Census',
    org: 'BPS Kota Semarang',
    summary:
      'Audited Economic Census submissions from field officers (PPL) to catch anomalies, inconsistencies, and entry errors prior to downstream processing.',
  },
  {
    period: 'Feb – Dec 2025',
    role: 'Member',
    org: 'Data Champion Society (DCS), UNNES',
    summary:
      'Participated in workshops and collaborative learning sessions on statistics, machine learning, and data analytics.',
  },
  {
    period: 'Jul – Dec 2023',
    role: 'Warehouse Operator Intern',
    org: 'PT Gosyen Solusi Indonesia',
    summary:
      'Conducted daily stock opname, inventory mutation reporting, order fulfillment, and CCTV installation and maintenance.',
  },
];

export const kaggle = {
  name: 'RSNA Knee Abnormality Detection',
  platform: 'Kaggle Competition',
  medal: 'Silver Medal',
  rank: 272,
  totalTeams: 6299,
  topPercent: 'Top 4.3%',
  year: '2026',
  url: 'https://www.kaggle.com/competitions/rsna-knee-abnormality-detection',
  certUrl: 'https://www.kaggle.com/certification/competitions/nxtirfan/rsna-knee-abnormality-detection',
  summary:
    'Global medical computer vision competition evaluated across 6,299 teams. Focused on rigorous DICOM data-quality auditing, weak-label extraction from clinical radiology reports, and systematic DINOv2 validation.',
  highlights: [
    'Audited medical DICOM imaging datasets to catch acquisition artifacts, metadata inconsistencies, and corrupt slices before training.',
    'Processed weak labels extracted from clinical radiology reports to expand usable supervision without polluting validation.',
    'Evaluated DINOv2-based computer vision experiments systematically against gold-standard evaluation subsets.',
  ],
  pipeline: [
    { step: '01', label: 'DICOM Audit', detail: 'Detect acquisition artifacts, corrupt slices & metadata issues' },
    { step: '02', label: 'Weak Labels', detail: 'Extract structured signals from clinical radiology reports' },
    { step: '03', label: 'DINOv2 Modeling', detail: 'Iterate on representation learning and CV training runs' },
    { step: '04', label: 'Gold Validation', detail: 'Evaluate systematically against clean gold-standard subsets' },
  ],
  stack: ['DINOv2', 'DICOM', 'PyTorch', 'Weak-Label Processing', 'Computer Vision'],
};

export const competitions = [
  {
    year: '2025',
    event: 'HOLOGY 8.0 Data Mining',
    title: 'Crowd Counting from Digital Imagery',
    role: 'Team Kura-kura Terbalik (Competition Submission)',
    summary:
      'Built a resumable PyTorch computer vision pipeline on 1,900 training and 500 test images using stratified 5-fold splits by crowd-density bins, experimenting with fine-tuned ResNet and CSRNet architectures.',
    stack: ['PyTorch', 'ResNet', 'CSRNet', '5-Fold Stratified CV'],
  },
];

export const education = [
  {
    period: '2024 – 2028',
    degree: 'B.S. Statistics and Data Science',
    school: 'Universitas Negeri Semarang (UNNES)',
    note: 'Faculty of Mathematics and Natural Sciences · GPA 3.74 / 4.00 · expected Aug 2028.',
  },
  {
    period: '2021 – 2024',
    degree: 'Computer & Network Engineering',
    school: 'SMK Negeri 8 Semarang',
    note: 'Vocational foundation in TCP/IP, routing, and hardware infrastructure.',
  },
];

export const certification = {
  issuer: 'MikroTik',
  title: 'MikroTik Certified Network Associate (MTCNA)',
  validity: 'May 2024 – May 2027',
  url: 'https://mikrotik.com/training/certificates/c306103cb580a06c104a',
};

export const stackGroups = [
  {
    label: 'Data & ML',
    items: ['Python', 'R', 'SQL', 'DINOv2', 'DICOM Audit', 'Google Earth Engine', 'Random Forest', 'XGBoost', 'SHAP'],
  },
  {
    label: 'Backend & Web',
    items: ['REST APIs', 'AI API Integration', 'Laravel 10', 'MariaDB / MySQL', 'Astro', 'Tailwind CSS', 'TypeScript'],
  },
  {
    label: 'Cloud & Network',
    items: ['AWS EC2', 'S3 & EBS', 'CloudWatch', 'SSM', 'Nginx & TLS', 'Containers', 'MikroTik', 'TCP/IP'],
  },
];
