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
  venue: 'SMDS · Vol. 1 No. 1 (2026), pp. 22–47',
  year: '2026',
  period: 'Jul–Sep 2026',
  title:
    'Comparative explainable ensemble learning for flood susceptibility mapping using Sentinel-1-derived flood inventory and multi-source geospatial data',
  subtitle: 'Case study of the Semarang–Demak coastal area, Central Java',
  summary:
    'Benchmarked seven ensemble algorithms against a balanced Sentinel-1 SAR binary flood inventory (March 2024 event) using Google Earth Engine predictors and SHAP interpretability.',
  doi: '10.15294/smds.v1i1.62500',
  doiUrl: 'https://doi.org/10.15294/smds.v1i1.62500',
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
  modelResults: [
    { model: 'Random Forest', auc: '0.852', acc: '0.791', prec: '0.727', recall: '0.932', f1: '0.816', cvRandom: '0.842 ± 0.019', cvSpatial: '0.593 ± 0.094' },
    { model: 'Stacking Ensemble', auc: '0.850', acc: '0.793', prec: '0.747', recall: '0.885', f1: '0.810', cvRandom: '0.841 ± 0.018', cvSpatial: '0.603 ± 0.094' },
    { model: 'CatBoost', auc: '0.849', acc: '0.786', prec: '0.743', recall: '0.876', f1: '0.804', cvRandom: '0.835 ± 0.018', cvSpatial: '0.565 ± 0.079' },
    { model: 'XGBoost', auc: '0.842', acc: '0.778', prec: '0.720', recall: '0.910', f1: '0.804', cvRandom: '0.825 ± 0.017', cvSpatial: '0.602 ± 0.081' },
    { model: 'LightGBM', auc: '0.836', acc: '0.782', prec: '0.734', recall: '0.885', f1: '0.802', cvRandom: '0.824 ± 0.021', cvSpatial: '0.614 ± 0.089' },
    { model: 'Extra Trees', auc: '0.835', acc: '0.778', prec: '0.766', recall: '0.799', f1: '0.782', cvRandom: '0.831 ± 0.020', cvSpatial: '0.591 ± 0.082' },
    { model: 'Gradient Boosting', auc: '0.831', acc: '0.767', prec: '0.736', recall: '0.833', f1: '0.782', cvRandom: '0.816 ± 0.021', cvSpatial: '0.598 ± 0.072' },
  ],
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
    'Zero-SSH administration through AWS Systems Manager (SSM) with Security Group restricted exclusively to ports 80 (HTTP-to-HTTPS redirect / Let’s Encrypt) and 443 (HTTPS).',
    'Automated logical mysqldump backups to Amazon S3, 20 GB EBS volume snapshots, and CloudWatch CPU/memory monitoring across four log groups.',
  ],
  stack: ['Laravel 10', 'MariaDB', 'Blade', 'Leaflet', 'Vite 5', 'AWS EC2', 'S3', 'CloudWatch', 'SSM', 'Nginx'],
};

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  note?: string;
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
    note: 'Short-term field contract alongside remote FlyRank internship',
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
  team: 'Team Krazy KIller',
  teamSize: 3,
  medal: 'Silver Medal',
  rank: 272,
  publicRank: 757,
  totalTeams: 6299,
  topPercent: 'Top 4.3%',
  privateScore: 0.944,
  publicScore: 0.958,
  year: '2026',
  url: 'https://www.kaggle.com/competitions/rsna-knee-abnormality-detection',
  certUrl: 'https://www.kaggle.com/certification/competitions/nxtirfan/rsna-knee-abnormality-detection',
  repoUrl: 'https://github.com/PashaAkrilian/RSNA-Knee-Abnormality-Detection',
  summary:
    'Global medical computer vision competition (12 knee abnormalities, macro ROC-AUC) across 6,299 teams with the 3-person Team Krazy KIller. Reached Private LB 0.944 (Public 0.958), climbing +485 places on the private shakeup.',
  highlights: [
    'Tackled extreme label sparsity: 98–99% of structured labels were missing (only 58 gold-labeled studies), with remaining supervision in clinical radiology reports across 9 languages and ~50% missing laterality.',
    'Contributed to DICOM data-quality auditing, weak-label extraction from clinical radiology reports, and DINOv2 modeling experiments alongside the team pipeline.',
    'Final selected submission used a 3-family per-finding rank blend built on public baselines (goodpjw2008, heliosli, nartaa): Raptor (CoAtNet 384px + mirrored 224px + S6F ConvNeXt), Compact (R6 4-fold flip-TTA), and the team’s distilled ConvNeXt-T 2.5D student.',
  ],
  pipeline: [
    { step: '01', label: 'DICOM Audit & Cache', detail: 'Exhaustive quality checks, 16 slices/series at 0.5 mm/px, 224×224 cache' },
    { step: '02', label: 'Weak Labeling', detail: 'Rule-based extractor over 9-language clinical radiology reports' },
    { step: '03', label: '3-Family Rank Blend', detail: 'CoAtNet Raptor + S6F ConvNeXt, R6 flip-TTA & ConvNeXt-T 2.5D student' },
    { step: '04', label: 'Evaluation & Shakeup', detail: 'Macro ROC-AUC: 0.958 Public (#757) to 0.944 Private (#272, +485 ranks)' },
  ],
  stack: ['PyTorch', 'CoAtNet', 'ConvNeXt-T 2.5D', 'DICOM Audit', 'Weak Labels', 'DINOv2'],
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

export const repositories = [
  {
    name: 'flood-dem-lab',
    lang: 'Python',
    url: 'https://github.com/nxtirfan/flood-dem-lab',
    summary:
      'Spatial-CV benchmark comparing global 30 m DEMs (SRTM, GLO-30, AW3D30) for coastal flood mapping, showing DEM choice outweighs tree-ensemble tuning across 8 models. Tested with pytest and CI.',
  },
  {
    name: 'case-pipeline',
    lang: 'Python',
    url: 'https://github.com/nxtirfan/case-pipeline',
    summary:
      'Backend AI capstone turning a raw catalog into a linked PDF brief via FastAPI, SQLite, authentication, cached LLM labels, Inngest background jobs/cron, and Playwright.',
  },
  {
    name: 'ai-decision-flow',
    lang: 'TypeScript',
    url: 'https://github.com/nxtirfan/ai-decision-flow',
    summary:
      'Visual AI decision workflow combining a React Flow editor with Inngest execution and OpenAI-SDK YES/NO classification steps.',
  },
  {
    name: 'pdf-report-generator',
    lang: 'Python',
    url: 'https://github.com/nxtirfan/pdf-report-generator',
    summary:
      'FastAPI service that aggregates SQLite bookstore records with SQL, renders HTML templates, generates PDFs via headless Playwright, and serves links.',
  },
  {
    name: 'background-job',
    lang: 'Python',
    url: 'https://github.com/nxtirfan/background-job',
    summary:
      'Async FastAPI + Inngest pipeline returning immediate HTTP 202 responses while running retryable background jobs, status polling, and cron heartbeats.',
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
    items: ['Python', 'R', 'SQL', 'PyTorch', 'DINOv2', 'DICOM Audit', 'Google Earth Engine', 'Random Forest', 'XGBoost', 'SHAP'],
  },
  {
    label: 'Backend & Web',
    items: ['FastAPI', 'REST APIs', 'AI API Integration', 'Inngest', 'Playwright', 'Laravel 10', 'SQLite', 'MariaDB / MySQL', 'Astro', 'Tailwind CSS', 'TypeScript'],
  },
  {
    label: 'Cloud & Network',
    items: ['AWS EC2', 'S3 & EBS', 'CloudWatch', 'SSM', 'Nginx & TLS', 'Containers', 'MikroTik', 'TCP/IP'],
  },
];
