// VitaPulse - Estado Padrão, Ilustrações de Exercícios e Persistência Segura
const STORAGE_KEY = 'vitapulse_state_v2';

const EXERCISE_SVGS = {
  supino: `<svg viewBox="0 0 240 130" width="100%" height="130"><rect x="35" y="88" width="170" height="10" rx="4" fill="#64748b"/><rect x="55" y="98" width="10" height="22" fill="#475569"/><rect x="175" y="98" width="10" height="22" fill="#475569"/><circle cx="70" cy="74" r="10" fill="#10b981"/><line x1="80" y1="78" x2="155" y2="78" stroke="#10b981" stroke-width="10" stroke-linecap="round"/><line x1="105" y1="78" x2="105" y2="38" stroke="#059669" stroke-width="7" stroke-linecap="round"/><line x1="65" y1="38" x2="145" y2="38" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><rect x="58" y="24" width="10" height="28" rx="2" fill="#ef4444"/><rect x="142" y="24" width="10" height="28" rx="2" fill="#ef4444"/></svg>`,
  agachamento: `<svg viewBox="0 0 240 130" width="100%" height="130"><circle cx="120" cy="28" r="10" fill="#10b981"/><line x1="85" y1="42" x2="155" y2="42" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><rect x="78" y="30" width="9" height="24" rx="2" fill="#ef4444"/><rect x="153" y="30" width="9" height="24" rx="2" fill="#ef4444"/><line x1="120" y1="40" x2="105" y2="74" stroke="#10b981" stroke-width="10" stroke-linecap="round"/><line x1="105" y1="74" x2="132" y2="92" stroke="#059669" stroke-width="8" stroke-linecap="round"/><line x1="132" y1="92" x2="118" y2="120" stroke="#059669" stroke-width="8" stroke-linecap="round"/></svg>`,
  remada: `<svg viewBox="0 0 240 130" width="100%" height="130"><circle cx="155" cy="40" r="10" fill="#10b981"/><line x1="145" y1="48" x2="95" y2="72" stroke="#10b981" stroke-width="10" stroke-linecap="round"/><line x1="95" y1="72" x2="88" y2="118" stroke="#059669" stroke-width="8" stroke-linecap="round"/><line x1="130" y1="58" x2="135" y2="95" stroke="#059669" stroke-width="7" stroke-linecap="round"/><rect x="120" y="94" width="30" height="8" rx="3" fill="#0f172a"/></svg>`,
  generico: `<svg viewBox="0 0 240 130" width="100%" height="130"><circle cx="120" cy="30" r="11" fill="#10b981"/><line x1="120" y1="42" x2="120" y2="82" stroke="#10b981" stroke-width="10" stroke-linecap="round"/><line x1="85" y1="56" x2="155" y2="56" stroke="#059669" stroke-width="8" stroke-linecap="round"/><line x1="120" y1="82" x2="100" y2="118" stroke="#059669" stroke-width="8" stroke-linecap="round"/><line x1="120" y1="82" x2="140" y2="118" stroke="#059669" stroke-width="8" stroke-linecap="round"/></svg>`
};

const DEFAULT_STATE = {
  theme: 'light',
  role: 'student',
  student: {
    name: 'Lucas Ferreira',
    heightCm: 178,
    goalWeight: 76.0,
    linkedTrainer: {
      linked: true,
      name: 'Personal Rafael Costa',
      cref: 'CREF 014892-G/SP',
      pin: 'VP-2026'
    }
  },
  trainer: {
    name: 'Rafael Costa',
    cref: 'CREF 014892-G/SP',
    invitePin: 'VP-2026',
    pendingRequests: [
      { id: 'req1', name: 'Mariana Silva', goal: 'Hipertrofia e condicionamento', date: 'Hoje' },
      { id: 'req2', name: 'Pedro Henrique', goal: 'Emagrecimento saudável', date: 'Ontem' }
    ],
    activeStudents: [
      { id: 'stu1', name: 'Lucas Ferreira', adherence: 88, status: 'Ativo' }
    ]
  },
  smartwatch: {
    device: 'Apple Watch Series 9',
    steps: 8420,
    restingHr: 58,
    calories: 540,
    sleepHours: 7.4,
    hrv: 64,
    lastSync: 'Hoje, 08:15'
  },
  workouts: [
    {
      id: 'w1',
      name: 'Supino Reto com Barra',
      muscle: 'Peitoral',
      sets: 4,
      reps: '8-10',
      weight: 60,
      prevWeight: 56,
      done: false,
      svg: 'supino',
      tips: 'Mantenha as escápulas retraídas no banco, pés firmes no chão e controle a descida em 2 segundos.'
    },
    {
      id: 'w2',
      name: 'Agachamento Livre',
      muscle: 'Pernas',
      sets: 4,
      reps: '10',
      weight: 80,
      prevWeight: 75,
      done: true,
      svg: 'agachamento',
      tips: 'Coluna neutra, joelhos acompanhando a linha dos pés e abdômen contraído durante todo o movimento.'
    },
    {
      id: 'w3',
      name: 'Remada Curvada',
      muscle: 'Costas',
      sets: 3,
      reps: '12',
      weight: 50,
      prevWeight: 48,
      done: false,
      svg: 'remada',
      tips: 'Incline o tronco a cerca de 45 graus e puxe a barra em direção ao umbigo sem balançar a lombar.'
    }
  ],
  nutrition: [
    { id: 'n1', type: 'Refeição', time: '07:30', title: 'Café da Manhã Proteico', details: '3 ovos mexidos, 2 fatias de pão integral e café sem açúcar', done: true },
    { id: 'n2', type: 'Suplemento', time: '12:00', title: 'Creatina Monohidratada', details: '5g com água após o almoço', done: true },
    { id: 'n3', type: 'Refeição', time: '12:30', title: 'Almoço Equilibrado', details: '150g frango grelhado, 120g arroz, feijão e salada verde', done: false },
    { id: 'n4', type: 'Suplemento', time: '18:30', title: 'Whey Protein Isolado', details: '30g pós-treino com 250ml de água', done: false }
  ],
  measurements: [
    { date: '2026-09-01', weight: 81.4, waist: 88.0, chest: 99.0, hip: 101.0, arm: 35.5, thigh: 58.0 },
    { date: '2026-10-01', weight: 79.8, waist: 86.2, chest: 99.5, hip: 100.0, arm: 36.0, thigh: 58.5 },
    { date: '2026-11-01', weight: 78.5, waist: 84.5, chest: 100.2, hip: 99.2, arm: 36.6, thigh: 59.0 },
    { date: '2026-11-29', weight: 77.6, waist: 83.4, chest: 100.8, hip: 98.5, arm: 37.0, thigh: 59.4 }
  ],
  reports: {
    diario: { labels: ['08h','11h','14h','17h','20h'], load: [0, 0, 0, 4200, 4200], adherence: 85, avgSleep: 7.4, stepsAvg: 8420 },
    semanal: { labels: ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'], load: [4100, 4500, 0, 4800, 4600, 3200, 0], adherence: 88, avgSleep: 7.2, stepsAvg: 8900 },
    mensal: { labels: ['Sem 1','Sem 2','Sem 3','Sem 4'], load: [18200, 19500, 20400, 21200], adherence: 86, avgSleep: 7.3, stepsAvg: 8650 },
    trimestral: { labels: ['Set','Out','Nov'], load: [72000, 78500, 84200], adherence: 84, avgSleep: 7.1, stepsAvg: 8400 },
    semestral: { labels: ['Jun','Jul','Ago','Set','Out','Nov'], load: [60000, 64000, 68000, 72000, 78500, 84200], adherence: 82, avgSleep: 7.0, stepsAvg: 8150 },
    anual: { labels: ['Jan','Mar','Mai','Jul','Set','Nov'], load: [48000, 54000, 59000, 64000, 72000, 84200], adherence: 81, avgSleep: 7.1, stepsAvg: 8050 }
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      student: { ...DEFAULT_STATE.student, ...(parsed.student || {}) },
      trainer: { ...DEFAULT_STATE.trainer, ...(parsed.trainer || {}) },
      smartwatch: { ...DEFAULT_STATE.smartwatch, ...(parsed.smartwatch || {}) },
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : structuredClone(DEFAULT_STATE.workouts),
      nutrition: Array.isArray(parsed.nutrition) ? parsed.nutrition : structuredClone(DEFAULT_STATE.nutrition),
      measurements: Array.isArray(parsed.measurements) && parsed.measurements.length ? parsed.measurements : structuredClone(DEFAULT_STATE.measurements)
    };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
