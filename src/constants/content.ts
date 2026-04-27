// src/constants/content.ts
export const STATS = [
  { value: '20', label: 'Days to First Draft', sublabel: 'Average' },
  { value: '25+', label: 'Clients', sublabel: 'Served' },
  { value: '100%', label: 'Plagiarism-Free', sublabel: 'Guaranteed' },
  { value: '75+', label: 'Research Studies', sublabel: 'Completed' },
] as const;

export const FAQ_ITEMS = [
  {
    id: '1',
    question: 'How does the collaboration with ReSurge work?',
    answer:
      'Our team of data scientists, subject matter experts, and AI engineers work alongside our researchers to analyse massive datasets, cross-reference high-impact literature, and generate preliminary drafts. AI functions as a catalyst, ensuring speed while human experts maintain clinical precision and ethical oversight.',
  },
  {
    id: '2',
    question: 'What about data ownership?',
    answer:
      'ReSurge maintains no ownership over your research data or final manuscripts. You retain 100% intellectual property rights upon completion. All data is purged from our indexing systems upon project handover or termination.',
  },
  {
    id: '3',
    question: 'Is the initiation fee refundable?',
    answer:
      'The 30% initiation fee reflects the high-intensity overhead of launching a research project (expert allocation, data indexing, and scoping). It is generally non-refundable unless ReSurge fails to meet the initial feasibility report milestones.',
  },
  {
    id: '4',
    question: 'How do you ensure plagiarism-free manuscripts?',
    answer:
      'Every draft undergoes a dual-layer check: first, against our semantic archive using AI cross-referencing, and second, via standard academic plagiarism detection tools. We guarantee a less than 5% plagiarism score for all final manuscripts.',
  },
] as const;

export const CLINICAL_BREADTH = {
  studyTypes: [
    'Retrospective Studies', 'Prospective Studies', 'Cross-sectional',
    'Cohort Studies', 'Case Series', 'Case Reports', 'RCTs',
  ],
  studyDesign: [
    'Single-center', 'Multi-center', 'Double-blind',
    'Controlled Trials', 'Observational', 'Interventional',
  ],
  dataTypes: [
    'Clinical Records', 'Laboratory Data', 'Imaging Data',
    'Genomic Data', 'Survey Data', 'Registry Data',
  ],
  statisticalSupport: [
    'Descriptive Stats', 'Inferential Stats', 'Survival Analysis',
    'Regression Models', 'ML & AI', 'Meta-analysis',
  ],
} as const;

export const PHILOSOPHY = {
  label: 'The ReSurge Philosophy',
  heading: 'Bridging Clinical Insight & Academic Excellence.',
  body: 'ReSurge operates as your technical research conduit. We have refined the synthesis of raw clinical data into structured academic intelligence, allowing physicians, researchers, and students to focus on experimentation, while we navigate the administrative and analytical complexities of top-tier publication.',
  quote:
    '"Transitioning from raw clinical data to indexed literature requires a partner who understands the language of science."',
  attribution: 'Team ReSurge',
} as const;

export const INSTITUTION_NAMES = [
  'AIIMS', 'Fortis', 'Apollo', 'Medanta', 'Max', 'Manipal', 'Narayana', 'JIPMER',
] as const;
