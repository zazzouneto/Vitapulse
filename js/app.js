// VitaPulse - Controlador Principal da Aplicação
let state = loadState();
let currentTab = 'dashboard';
let currentPeriod = 'semanal';
let timerSeconds = 60;
let timerInterval = null;

function init() {
  applyTheme();
  renderRoleUI();
  renderAll();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️ Claro' : '🌙 Escuro';
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState(state);
  applyTheme();
}

function setRole(role) {
  state.role = role;
  saveState(state);
  currentTab = role === 'trainer' ? 'trainer-panel' : 'dashboard';
  renderRoleUI();
  renderAll();
}

function renderRoleUI() {
  document.getElementById('btnRoleStudent').classList.toggle('active', state.role === 'student');
  document.getElementById('btnRoleTrainer').classList.toggle('active', state.role === 'trainer');

  const tabs = state.role === 'student'
    ? [
        { id: 'dashboard', label: '🏠 Hoje & Smartwatch' },
        { id: 'workouts', label: '🏋️ Treinos & Cargas' },
        { id: 'nutrition', label: '🥗 Nutrição & Suplementos' },
        { id: 'measures', label: '📏 Peso & Medidas' },
        { id: 'advisor', label: '🦘 Conselheiro IA' },
        { id: 'reports', label: '📊 Relatórios' }
      ]
    : [
        { id: 'trainer-panel', label: '👥 Alunos & Solicitações' },
        { id: 'workouts', label: '🏋️ Prescrever Treinos' },
        { id: 'nutrition', label: '🥗 Plano Alimentar' },
        { id: 'measures', label: '📏 Avaliação Física' },
        { id: 'reports', label: '📊 Relatórios' }
      ];

  const nav = document.getElementById('navTabs');
  nav.innerHTML = tabs.map(t =>
    `<button class="tab-btn ${t.id === currentTab ? 'active' : ''}" onclick="switchTab('${t.id}')">${t.label}</button>`
  ).join('');

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const activeSec = document.getElementById('sec-' + currentTab);
  if (activeSec) activeSec.classList.add('active');
}

function switchTab(tabId) {
  currentTab = tabId;
  renderRoleUI();
  renderAll();
}

function renderAll() {
  renderDashboard();
  renderTrainerPanel();
  renderWorkouts();
  renderNutrition();
  renderMeasures();
  renderReports();
}

function renderDashboard() {
  const sw = state.smartwatch;
  const doneWorkouts = state.workouts.filter(w => w.done).length;
  const doneNutri = state.nutrition.filter(n => n.done).length;
  const linked = state.student.linkedTrainer;

  document.getElementById('swSteps').textContent = sw.steps.toLocaleString('pt-BR');
  document.getElementById('swHr').textContent = sw.restingHr + ' bpm';
  document.getElementById('swSleep').textContent = sw.sleepHours + 'h';
  document.getElementById('swHrv').textContent = sw.hrv + ' ms';
  document.getElementById('swMeta').textContent = `${sw.device} • Sincronizado: ${sw.lastSync}`;
  document.getElementById('dashWorkouts').textContent = `${doneWorkouts}/${state.workouts.length}`;
  document.getElementById('dashNutri').textContent = `${doneNutri}/${state.nutrition.length}`;

  const linkBox = document.getElementById('trainerLinkBox');
  if (linked.linked) {
    linkBox.innerHTML = `
      <div>
        <span class="badge">Personal Vinculado</span>
        <div style="font-weight:700; margin-top:4px;">${linked.name}</div>
        <div class="stat-sub">${linked.cref} • Código: ${linked.pin}</div>
      </div>
      <button class="btn btn-sm" onclick="unlinkTrainer()">Desvincular</button>`;
  } else {
    linkBox.innerHTML = `
      <div style="flex:1;">
        <span class="badge badge-warn">Modo Autônomo (Sem Personal)</span>
        <div class="stat-sub" style="margin-top:4px;">Digite o código PIN do seu Personal para vincular (ex: VP-2026)</div>
      </div>
      <div style="display:flex; gap:0.5rem;">
        <input id="pinInput" placeholder="Código PIN" style="width:130px;">
        <button class="btn btn-primary btn-sm" onclick="linkTrainer()">Vincular</button>
      </div>`;
  }
}

function syncSmartwatch() {
  state.smartwatch.steps += Math.floor(Math.random() * 450 + 100);
  state.smartwatch.calories += Math.floor(Math.random() * 45 + 15);
  state.smartwatch.lastSync = 'Agora mesmo';
  saveState(state);
  renderDashboard();
}

function linkTrainer() {
  const pin = (document.getElementById('pinInput')?.value || '').trim().toUpperCase();
  if (!pin) return alert('Informe um código PIN válido (ex: VP-2026).');
  state.student.linkedTrainer = { linked: true, name: state.trainer.name, cref: state.trainer.cref, pin };
  saveState(state);
  renderDashboard();
}

function unlinkTrainer() {
  state.student.linkedTrainer.linked = false;
  saveState(state);
  renderDashboard();
}

function renderTrainerPanel() {
  const reqEl = document.getElementById('pendingList');
  if (!reqEl) return;
  document.getElementById('trainerPinDisplay').textContent = state.trainer.invitePin;

  if (!state.trainer.pendingRequests.length) {
    reqEl.innerHTML = '<p class="stat-sub">Nenhuma solicitação pendente no momento.</p>';
  } else {
    reqEl.innerHTML = state.trainer.pendingRequests.map(r => `
      <div class="item-row">
        <div>
          <strong>${r.name}</strong>
          <div class="stat-sub">${r.goal} • ${r.date}</div>
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-primary btn-sm" onclick="acceptStudent('${r.id}')">Aceitar</button>
          <button class="btn btn-sm" onclick="rejectStudent('${r.id}')">Recusar</button>
        </div>
      </div>`).join('');
  }

  document.getElementById('activeStudentsList').innerHTML = state.trainer.activeStudents.map(s => `
    <div class="item-row">
      <div><strong>${s.name}</strong><div class="stat-sub">Aderência semanal: ${s.adherence}%</div></div>
      <span class="badge">${s.status}</span>
    </div>`).join('');
}

function acceptStudent(id) {
  const idx = state.trainer.pendingRequests.findIndex(r => r.id === id);
  if (idx === -1) return;
  const req = state.trainer.pendingRequests.splice(idx, 1)[0];
  state.trainer.activeStudents.push({ id: 'stu_' + Date.now(), name: req.name, adherence: 100, status: 'Novo Aluno' });
  saveState(state);
  renderTrainerPanel();
}

function rejectStudent(id) {
  state.trainer.pendingRequests = state.trainer.pendingRequests.filter(r => r.id !== id);
  saveState(state);
  renderTrainerPanel();
}

function renderWorkouts() {
  const list = document.getElementById('workoutList');
  document.getElementById('trainerAddWorkoutBox').style.display = state.role === 'trainer' ? 'block' : 'none';
  list.innerHTML = state.workouts.map(w => `
    <div class="item-row ${w.done ? 'done' : ''}">
      <div style="flex:1; min-width:220px;">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <strong>${w.name}</strong>
          <span class="badge">${w.muscle}</span>
          ${w.weight > w.prevWeight ? '<span class="badge badge-info">PR ↑</span>' : ''}
        </div>
        <div class="stat-sub">${w.sets} séries × ${w.reps} reps • Anterior: ${w.prevWeight}kg</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <input type="number" value="${w.weight}" style="width:82px;" onchange="updateLoad('${w.id}', this.value)" title="Carga atual (kg)">
        <button class="btn btn-sm" onclick="openExerciseModal('${w.id}')">👁️ Execução</button>
        <button class="btn btn-sm ${w.done ? 'btn-primary' : ''}" onclick="toggleWorkout('${w.id}')">${w.done ? '✓ Feito' : 'Concluir'}</button>
      </div>
    </div>`).join('');
}

function addWorkout(e) {
  e.preventDefault();
  const name = document.getElementById('wName').value.trim();
  const muscle = document.getElementById('wMuscle').value;
  const sets = parseInt(document.getElementById('wSets').value, 10) || 3;
  const reps = document.getElementById('wReps').value.trim() || '10';
  const weight = parseFloat(document.getElementById('wWeight').value) || 20;
  const tips = document.getElementById('wTips').value.trim() || 'Execute com amplitude completa e controle respiratório.';
  const svg = document.getElementById('wSvg').value;
  if (!name) return;
  state.workouts.push({ id: 'w_' + Date.now(), name, muscle, sets, reps, weight, prevWeight: weight, done: false, svg, tips });
  saveState(state);
  e.target.reset();
  renderWorkouts();
}

function updateLoad(id, val) {
  const w = state.workouts.find(x => x.id === id);
  if (!w) return;
  w.prevWeight = w.weight;
  w.weight = parseFloat(val) || 0;
  saveState(state);
  renderWorkouts();
}

function toggleWorkout(id) {
  const w = state.workouts.find(x => x.id === id);
  if (!w) return;
  w.done = !w.done;
  saveState(state);
  renderWorkouts();
  renderDashboard();
}

function openExerciseModal(id) {
  const w = state.workouts.find(x => x.id === id);
  if (!w) return;
  document.getElementById('modalTitle').textContent = w.name + ' (' + w.muscle + ')';
  document.getElementById('modalSvg').innerHTML = EXERCISE_SVGS[w.svg] || EXERCISE_SVGS.generico;
  document.getElementById('modalTips').textContent = w.tips;
  document.getElementById('exerciseModal').classList.add('open');
}

function closeModal() {
  document.getElementById('exerciseModal').classList.remove('open');
}

function renderNutrition() {
  const list = document.getElementById('nutritionList');
  list.innerHTML = state.nutrition.map(n => `
    <div class="item-row ${n.done ? 'done' : ''}">
      <div>
        <span class="badge ${n.type === 'Suplemento' ? 'badge-info' : ''}">${n.type} • ${n.time}</span>
        <div style="font-weight:700; margin-top:4px;">${n.title}</div>
        <div class="stat-sub">${n.details}</div>
      </div>
      <button class="btn btn-sm ${n.done ? 'btn-primary' : ''}" onclick="toggleNutrition('${n.id}')">${n.done ? '✓ Registrado' : 'Marcar'}</button>
    </div>`).join('');
}

function addNutrition(e) {
  e.preventDefault();
  const type = document.getElementById('nType').value;
  const time = document.getElementById('nTime').value || '10:00';
  const title = document.getElementById('nTitle').value.trim();
  const details = document.getElementById('nDetails').value.trim();
  if (!title) return;
  state.nutrition.push({ id: 'n_' + Date.now(), type, time, title, details, done: false });
  saveState(state);
  e.target.reset();
  renderNutrition();
}

function toggleNutrition(id) {
  const n = state.nutrition.find(x => x.id === id);
  if (!n) return;
  n.done = !n.done;
  saveState(state);
  renderNutrition();
  renderDashboard();
}

function renderMeasures() {
  const ms = state.measurements;
  const last = ms[ms.length - 1];
  const first = ms[0];
  const h = (state.student.heightCm || 175) / 100;
  const bmi = (last.weight / (h * h)).toFixed(1);
  const diff = (last.weight - first.weight).toFixed(1);

  document.getElementById('mCurrentWeight').textContent = last.weight.toFixed(1) + ' kg';
  document.getElementById('mGoalWeight').textContent = state.student.goalWeight.toFixed(1) + ' kg';
  document.getElementById('mBmi').textContent = bmi;
  document.getElementById('mDiff').textContent = (diff > 0 ? '+' : '') + diff + ' kg';

  document.getElementById('measuresTableBody').innerHTML = [...ms].reverse().map(m => `
    <tr>
      <td>${m.date}</td><td><strong>${m.weight} kg</strong></td>
      <td>${m.waist} cm</td><td>${m.chest} cm</td><td>${m.hip} cm</td><td>${m.arm} cm</td><td>${m.thigh} cm</td>
    </tr>`).join('');

  if (currentTab === 'measures') {
    renderWeightChart(state);
    renderMeasuresChart(state);
  }
}

function addMeasurement(e) {
  e.preventDefault();
  const entry = {
    date: document.getElementById('mDate').value || new Date().toISOString().slice(0, 10),
    weight: parseFloat(document.getElementById('mWeight').value),
    waist: parseFloat(document.getElementById('mWaist').value) || 0,
    chest: parseFloat(document.getElementById('mChest').value) || 0,
    hip: parseFloat(document.getElementById('mHip').value) || 0,
    arm: parseFloat(document.getElementById('mArm').value) || 0,
    thigh: parseFloat(document.getElementById('mThigh').value) || 0
  };
  if (!entry.weight) return;
  state.measurements.push(entry);
  saveState(state);
  e.target.reset();
  renderMeasures();
}

function renderReports() {
  const rep = state.reports[currentPeriod];
  document.getElementById('repAdherence').textContent = rep.adherence + '%';
  document.getElementById('repSleep').textContent = rep.avgSleep + 'h';
  document.getElementById('repSteps').textContent = rep.stepsAvg.toLocaleString('pt-BR');
  document.querySelectorAll('.period-btn').forEach(b => b.classList.toggle('btn-primary', b.dataset.period === currentPeriod));
  if (currentTab === 'reports') renderReportChart(state, currentPeriod);
}

function setPeriod(period) {
  currentPeriod = period;
  renderReports();
}

function exportCSV() {
  const rows = [['Data','Peso(kg)','Cintura(cm)','Peito(cm)','Quadril(cm)','Braco(cm)','Coxa(cm)']];
  state.measurements.forEach(m => rows.push([m.date, m.weight, m.waist, m.chest, m.hip, m.arm, m.thigh]));
  const csv = rows.map(r => r.join(',')).join('\n');
  downloadFile(csv, 'vitapulse-relatorio.csv', 'text/csv');
}

function exportJSON() {
  downloadFile(JSON.stringify(state, null, 2), 'vitapulse-backup.json', 'application/json');
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

// Conselheiro de Rotina (Kango AI)
async function sendAdvisorMsg(presetText) {
  const input = document.getElementById('advisorInput');
  const text = presetText || input.value.trim();
  if (!text) return;
  if (!presetText) input.value = '';

  const box = document.getElementById('chatBox');
  box.innerHTML += `<div class="msg msg-user">${text}</div>`;

  let reply = '';
  const lower = text.toLowerCase();
  if (lower.includes('dormi') || lower.includes('sono') || state.smartwatch.sleepHours < 6) {
    reply = '🦘 <strong>Kango recomenda:</strong> Como o sono esteve abaixo do ideal, reduza a carga em 15% hoje, foque em técnica limpa e priorize 10 minutos de mobilidade + hidratação extra.';
  } else if (lower.includes('tempo') || lower.includes('20 min')) {
    reply = '🦘 <strong>Treino Express (20 min):</strong> Faça os 2 exercícios compostos principais em bi-set (3 séries cada, descanso de 45s). Constância vale mais que perfeição!';
  } else if (lower.includes('dieta') || lower.includes('fugi') || lower.includes('comi')) {
    reply = '🦘 <strong>Sem culpa!</strong> Não tente compensar pulando refeições. Apenas retome normalmente a próxima refeição do plano, aumente a ingestão de água e faça uma caminhada leve de 20 minutos.';
  } else {
    reply = `🦘 <strong>Ajuste de Rota:</strong> Baseado nos seus dados atuais (${state.smartwatch.steps} passos e ${state.smartwatch.sleepHours}h de sono), mantenha a progressão gradual de carga e registre todas as séries para o seu Personal acompanhar.`;
  }

  box.innerHTML += `<div class="msg msg-ai">${reply}</div>`;
  box.scrollTop = box.scrollHeight;
}

// Cronômetro de Descanso
function toggleTimer() {
  const btn = document.getElementById('timerBtn');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = '▶';
    return;
  }
  btn.textContent = '⏸';
  timerInterval = setInterval(() => {
    timerSeconds--;
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerSeconds = 60;
      btn.textContent = '▶';
      alert('⏱️ Descanso finalizado! Hora da próxima série.');
    }
    document.getElementById('timerDisplay').textContent = timerSeconds + 's';
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 60;
  document.getElementById('timerDisplay').textContent = '60s';
  document.getElementById('timerBtn').textContent = '▶';
}

window.addEventListener('DOMContentLoaded', init);
