export const HINDI_ADVISORY =
  'कांके क्लस्टर के किसानों के लिए फसलकवच पाला चेतावनी। आज रात आलू के खेत का तापमान 2.1 डिग्री सेल्सियस तक गिर सकता है। कृपया शाम 4 बजकर 30 मिनट से 6 बजकर 45 मिनट के बीच हल्की सिंचाई पूरी करें और शाम का छिड़काव रोक दें।';

export const NAV_LINKS = [
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'demo', label: 'Product Demo', href: '#demo' },
  { id: 'pipeline', label: 'How It Works', href: '#pipeline' },
  { id: 'architecture', label: 'Architecture', href: '#architecture' },
];

export const CROP_STATES = {
  potato: {
    key: 'potato',
    emoji: '🥔',
    label: 'Potato',
    hindi: 'आलू',
    toast: 'Potato (आलू): Critical frost threshold < 2.5°C during tuber stage',
    pillDot: 'bg-coral',
    pillText: '2.1°C Frost Alert',
    pillWindow: 'Irrigate 4:30–6:45 PM',
    boxClass: 'bg-[#FFF6F5] border-coral/30',
    riskClass: 'bg-coral text-white',
    riskText: '▲ CRITICAL FROST',
    stage: 'Potato · Tuber',
    tempClass: 'text-coral',
    temp: '2.1°C',
    time: 'at 2:30 AM',
    desc: 'Local valley offset (Δ -1.5°C) applied. Protect ridges with light evening irrigation before sunset.',
    winTitle: 'Irrigate 4:30 PM – 6:45 PM',
    winSub: 'Hindi voice note cached in S3',
  },
  mustard: {
    key: 'mustard',
    emoji: '🌸',
    label: 'Mustard',
    hindi: 'सरसों',
    toast: 'Mustard (सरसों): Blight watch active when night dew stays high',
    pillDot: 'bg-[#D99B16]',
    pillText: '5.4°C Blight Watch',
    pillWindow: 'Hold evening sprays',
    boxClass: 'bg-[#FFF9EC] border-amberfrost/60',
    riskClass: 'bg-amberfrost text-pine',
    riskText: '● BLIGHT WATCH',
    stage: 'Mustard · Flowering',
    tempClass: 'text-[#A36A04]',
    temp: '5.4°C',
    time: 'at 4:00 AM',
    desc: 'High morning humidity expected on Canal Ridge. Skip foliar spray and inspect lower leaves at sunrise.',
    winTitle: 'Inspect after 8:00 AM',
    winSub: 'Dew clears after sunrise',
  },
  wheat: {
    key: 'wheat',
    emoji: '🌾',
    label: 'Wheat',
    hindi: 'गेहूं',
    toast: 'Wheat (गेहूं): Safe tonight at 6.8°C on upland plots',
    pillDot: 'bg-sage',
    pillText: '6.8°C Wheat Safe',
    pillWindow: 'Normal care tonight',
    boxClass: 'bg-[#F1F9F0] border-sage/35',
    riskClass: 'bg-sage text-white',
    riskText: '✓ SAFE TONIGHT',
    stage: 'Wheat · Grain fill',
    tempClass: 'text-forest',
    temp: '6.8°C',
    time: 'at 4:30 AM',
    desc: 'Upland plots stay comfortably above the frost zone. No protective evening irrigation required.',
    winTitle: 'No action needed today',
    winSub: 'Next check: 4:00 PM tomorrow',
  },
};

export const CHECKLIST_ITEMS = [
  {
    id: 'irrigate',
    lead: 'Light surface irrigation',
    rest: ' between 4:30 PM – 6:45 PM.',
  },
  {
    id: 'spray',
    lead: 'Hold evening fungicide sprays',
    rest: ' until morning dew clears.',
  },
  {
    id: 'mulch',
    lead: 'Mulch northern bunds',
    rest: ' to shield young tuber foliage.',
  },
  {
    id: 'verify',
    lead: 'Submit 7:00 AM check',
    rest: ' to calibrate village Δ_local.',
  },
];

export const CHAT_CHIPS = [
  { label: 'When to irrigate?', prompt: 'When should I irrigate potato tonight?', style: 'mint' },
  { label: 'Hold sprays?', prompt: 'Should I hold fungicide sprays?', style: 'cream' },
  { label: 'Mustard risk?', prompt: 'What about Mustard blight watch?', style: 'white' },
  { label: 'हिंदी में बताएं', prompt: 'हिंदी में संक्षेप सलाह बताएं', style: 'hindi' },
];

export const SARPANCH_KPIS = [
  { label: 'Plots Monitored', target: 42, suffix: '', decimals: 0, sub: '3 Rabi crops', cardClass: 'bg-frostbg border-forest/10', labelClass: 'text-ink/55', valClass: 'text-pine', subClass: 'text-sage' },
  { label: 'Critical Frost', target: 11, suffix: '', decimals: 0, sub: 'Potato plots', cardClass: 'bg-[#FFF6F5] border-coral/25', labelClass: 'text-coral', valClass: 'text-coral', subClass: 'text-ink/60' },
  { label: 'Voice Delivered', target: 96, suffix: '%', decimals: 0, sub: 'Polly audio', cardClass: 'bg-[#FFF7E6] border-amberfrost/50', labelClass: 'text-forest', valClass: 'text-pine', subClass: 'text-ink/60' },
  { label: 'Avg Δ_local', target: -1.5, suffix: '°C', decimals: 1, sub: '7:00 AM tuned', cardClass: 'bg-[#EBF6E9] border-sage/25', labelClass: 'text-forest', valClass: 'text-forest', subClass: 'text-sage' },
];

export const PLOT_RISKS = [
  {
    crop: 'Potato',
    hindi: 'आलू',
    temp: '2.1°C',
    tempClass: 'text-coral',
    offset: '-1.5°C',
    status: 'Critical Frost',
    badgeClass: 'bg-coral/[0.12] text-coral',
    rowHover: 'hover:bg-[#FFF6F5]/60',
    action: 'Irrigate 4:30–6:45 PM & hold sprays',
  },
  {
    crop: 'Mustard',
    hindi: 'सरसों',
    temp: '5.4°C',
    tempClass: 'text-pine',
    offset: '-0.8°C',
    status: 'Blight Watch',
    badgeClass: 'bg-amberfrost/35 text-pine',
    rowHover: 'hover:bg-[#FFF7E6]/50',
    action: 'Inspect morning dew moisture',
  },
  {
    crop: 'Wheat',
    hindi: 'गेहूं',
    temp: '6.8°C',
    tempClass: 'text-forest',
    offset: '-0.4°C',
    status: 'Safe',
    badgeClass: 'bg-[#EBF6E9] text-forest',
    rowHover: 'hover:bg-[#EBF6E9]/45',
    action: 'No evening action needed',
  },
];

export const VILLAGE_NOTICE_TEXT = [
  'FasalKavach Village Bulletin (4:00 PM IST) — Kanke Cluster',
  '• Potato (आलू): CRITICAL FROST 2.1°C (Δ_local -1.5°C). Irrigate 4:30–6:45 PM & hold sprays.',
  '• Mustard (सरसों): Blight Watch 5.4°C. Inspect morning dew.',
  '• Wheat (गेहूं): Safe 6.8°C.',
  'सूचना (फसलकवच): आज रात 2.1°C पाला खतरा। शाम 4:30–6:45 बजे हल्की सिंचाई करें।',
].join('\n');

export const PIPELINE_STEPS = [
  {
    badge: '1 · 4:00 PM IST',
    badgeClass: 'bg-[#EBF6E9] text-forest',
    title: '4:00 PM Daily Check',
    desc: 'Every afternoon before sunset, the system wakes up automatically to check all registered village clusters.',
  },
  {
    badge: '2 · Risk Check',
    badgeClass: 'bg-[#EBF6E9] text-forest',
    title: 'Field-Level Risk Score',
    desc: 'We pull hourly weather data, adjust it for low-lying fields where frost settles, and score each crop individually.',
  },
  {
    badge: '3 · Voice Note',
    badgeClass: 'bg-[#FFF4E0] text-[#9A6208]',
    title: 'Hindi Voice Guidance',
    desc: 'Clear, calm action steps are created in Hindi or local dialects and turned into ready-to-play audio notes.',
  },
  {
    badge: '4 · 7:00 AM Check',
    badgeClass: 'bg-[#FDECEC] text-[#C93B2B]',
    title: 'Alerts & Morning Check',
    desc: 'Farmers and Sarpanches receive the alert before sunset. One tap at 7:00 AM confirms what happened to sharpen tomorrow’s forecast.',
  },
];

export const AWS_SERVICES = [
  {
    name: 'AWS Amplify',
    desc: 'Hosts the mobile-first React + Vite PWA over HTTPS for voice & camera support.',
  },
  {
    name: 'Amazon API Gateway',
    desc: 'Exposes clean REST endpoints (/plots, /chat, /verify).',
  },
  {
    name: 'AWS Lambda (Python 3.12)',
    desc: 'Runs risk scoring, weather batching, chat routing, and calibration logic.',
  },
  {
    name: 'Amazon DynamoDB',
    desc: 'Stores plots (phone-index), cluster offsets, and daily risk logs.',
  },
  {
    name: 'Amazon EventBridge',
    desc: 'Triggers the daily 4:00 PM IST automated risk evaluation schedule.',
  },
  {
    name: 'Amazon Bedrock',
    desc: 'Generates crop-grounded advisories and powers multi-turn Fasal Salah chat.',
  },
  {
    name: 'Amazon Polly',
    desc: 'Synthesizes calm, natural Hindi voice notes for accessible audio guidance.',
  },
  {
    name: 'Amazon S3',
    desc: 'Caches generated MP3 audio files so cluster alerts replay instantly at low cost.',
  },
  {
    name: 'Amazon SNS',
    desc: 'Sends consolidated SMS alert digests to farmers and Sarpanch groups.',
  },
];
