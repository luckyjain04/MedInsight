export type ConceptKey = 'neon' | 'pearl' | 'holo';
export type RoleMode = 'patient' | 'doctor';
export type ThemeMode = 'light' | 'dark';
export type UploadState = 'empty' | 'processing' | 'success' | 'error';

export type Finding = {
  id: string;
  name: string;
  value: string;
  unit: string;
  range: string;
  status: 'Normal' | 'High' | 'Low';
  delta: string;
  patientCopy: string;
  doctorCopy: string;
  math: string;
  limitation: string;
  definition: string;
};

export const conceptMeta: Record<ConceptKey, {
  label: string;
  kicker: string;
  philosophy: string;
  palette: string;
  visual: string;
  strengths: string;
  tradeoff: string;
  accent: string;
}> = {
  neon: {
    label: 'Neon Clinical Glass',
    kicker: 'Medical AI laboratory',
    philosophy: 'Futuristic clinical clarity with a midnight glass surface and restrained cyan light.',
    palette: 'Midnight navy · electric cyan · clinical mint',
    visual: 'A floating neural-medical orb with soft cyan rings and a readable clinical core.',
    strengths: 'Memorable capstone theatre, high contrast, strong “AI laboratory” identity.',
    tradeoff: 'Dark-first presentation needs careful brightness control for longer patient sessions.',
    accent: '#68e8ff',
  },
  pearl: {
    label: 'Pearl White + Aurora Glass',
    kicker: 'Patient-first healthcare AI',
    philosophy: 'A spacious, reassuring light-mode system that makes evidence feel approachable.',
    palette: 'Pearl white · ice blue · muted mint',
    visual: 'A translucent glass scan card with an aurora halo and quiet molecular details.',
    strengths: 'Most approachable for real-world patients, print-friendly, calm and accessible.',
    tradeoff: 'Less dramatic in a dark auditorium and more dependent on subtle shadows for hierarchy.',
    accent: '#2aa8c2',
  },
  holo: {
    label: 'Holographic Medical Intelligence',
    kicker: 'Explainable research workspace',
    philosophy: 'An immersive evidence workspace where documents, findings, and sources connect in view.',
    palette: 'Deep navy · holographic cyan · indigo · emerald',
    visual: 'A report sheet dissolving into structured data nodes, with evidence lines orbiting the result.',
    strengths: 'Best communicates CRF/XAI, RAG, trends, and technical depth to evaluators.',
    tradeoff: 'Information density must be managed so the research layer never overwhelms the patient story.',
    accent: '#63e6ff',
  },
};

export const findings: Finding[] = [
  {
    id: 'ldl',
    name: 'LDL Cholesterol',
    value: '165.0',
    unit: 'mg/dL',
    range: '< 100.0',
    status: 'High',
    delta: '+12%',
    patientCopy: 'Your LDL is high, which can cause plaque buildup.',
    doctorCopy: 'Hypercholesterolemia indicated. Elevated LDL-C levels observed.',
    math: '165.0 > 100.0',
    limitation: 'This result alone cannot diagnose heart disease or determine a treatment plan.',
    definition: 'LDL is often called “bad” cholesterol because higher levels can contribute to plaque buildup in blood vessels.',
  },
  {
    id: 'hgb',
    name: 'Hemoglobin',
    value: '11.2',
    unit: 'g/dL',
    range: '12.0 – 16.0',
    status: 'Low',
    delta: '−15%',
    patientCopy: 'Your hemoglobin is below the shown reference range.',
    doctorCopy: 'Mildly reduced hemoglobin observed against the supplied reference range.',
    math: '11.2 < 12.0',
    limitation: 'A single hemoglobin value cannot establish the cause of anemia.',
    definition: 'Hemoglobin is a protein in red blood cells that carries oxygen through the body.',
  },
  {
    id: 'creatinine',
    name: 'Creatinine',
    value: '0.92',
    unit: 'mg/dL',
    range: '0.60 – 1.10',
    status: 'Normal',
    delta: 'Stable',
    patientCopy: 'Your creatinine is within the shown reference range.',
    doctorCopy: 'Creatinine within the supplied reference interval.',
    math: '0.60 ≤ 0.92 ≤ 1.10',
    limitation: 'Kidney function interpretation also depends on context and other measurements.',
    definition: 'Creatinine is a waste product commonly used as one indicator when assessing kidney function.',
  },
];

export const trendData = [
  { month: 'Jan', ldl: 148, hgb: 13.1 },
  { month: 'Feb', ldl: 152, hgb: 12.7 },
  { month: 'Mar', ldl: 165, hgb: 11.2 },
  { month: 'Apr', ldl: 158, hgb: 11.5 },
  { month: 'May', ldl: 161, hgb: 11.4 },
];

export const evidenceCards = [
  {
    id: 'source-1',
    source: 'MedlinePlus',
    title: 'Cholesterol Levels: What You Need to Know',
    meta: 'Trusted source placeholder · publication details appear after verified retrieval',
    linkedFinding: 'LDL Cholesterol',
    relevance: 'High retrieval relevance',
    snippet: 'Use this area for the verified source passage returned by the RAG service. Demo copy is intentionally marked as a placeholder.',
  },
  {
    id: 'source-2',
    source: 'WHO',
    title: 'Anaemia: key facts',
    meta: 'Trusted source placeholder · publication details appear after verified retrieval',
    linkedFinding: 'Hemoglobin',
    relevance: 'Medium retrieval relevance',
    snippet: 'The evidence card will show a source excerpt, not a medical certainty score. The final link should come from the backend payload.',
  },
];

export const savedReports = [
  { date: '18 Mar 2025', name: 'Annual wellness panel', findings: '3 findings · 2 need attention', state: 'Reviewed' },
  { date: '09 Jan 2025', name: 'Routine blood work', findings: '3 findings · 1 needs attention', state: 'Archived' },
  { date: '22 Aug 2024', name: 'Preventive screening', findings: '2 findings · all within range', state: 'Reviewed' },
];
