// VitaPulse - Módulo de Gráficos (Chart.js)
const chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

function renderWeightChart(state) {
  const ctx = document.getElementById('weightChart');
  if (!ctx || typeof Chart === 'undefined') return;
  destroyChart('weightChart');
  const labels = state.measurements.map(m => m.date);
  const weights = state.measurements.map(m => m.weight);
  const goalLine = state.measurements.map(() => state.student.goalWeight);

  chartInstances['weightChart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Peso (kg)', data: weights, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.15)', fill: true, tension: 0.3 },
        { label: 'Meta (kg)', data: goalLine, borderColor: '#f59e0b', borderDash: [6, 6], pointRadius: 0, fill: false }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function renderMeasuresChart(state) {
  const ctx = document.getElementById('measuresChart');
  if (!ctx || typeof Chart === 'undefined') return;
  destroyChart('measuresChart');
  const labels = state.measurements.map(m => m.date);

  chartInstances['measuresChart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Cintura (cm)', data: state.measurements.map(m => m.waist), borderColor: '#ef4444', tension: 0.3 },
        { label: 'Peito (cm)', data: state.measurements.map(m => m.chest), borderColor: '#3b82f6', tension: 0.3 },
        { label: 'Braço (cm)', data: state.measurements.map(m => m.arm), borderColor: '#10b981', tension: 0.3 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function renderReportChart(state, period) {
  const ctx = document.getElementById('reportChart');
  if (!ctx || typeof Chart === 'undefined') return;
  destroyChart('reportChart');
  const rep = state.reports[period] || state.reports.semanal;

  chartInstances['reportChart'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: rep.labels,
      datasets: [
        { label: 'Volume de Carga (kg)', data: rep.load, backgroundColor: '#10b981', borderRadius: 8 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}
