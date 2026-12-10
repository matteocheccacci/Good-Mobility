// Anno nel footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mockup dell'app: orologio e partenze che si aggiornano
const pad = n => String(n).padStart(2, '0');
const hhmm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
const start = Date.now();

function aggiornaApp() {
  const now = new Date();
  document.getElementById('app-clock').textContent = hhmm(now);

  // Ogni riga ha data-in = minuti alla partenza all'apertura della pagina
  const trascorsi = Math.floor((Date.now() - start) / 60000);
  document.querySelectorAll('.dep[data-in]').forEach(row => {
    const ciclo = Number(row.dataset.cycle) || 30;
    const min = (Number(row.dataset.in) - trascorsi % ciclo + ciclo) % ciclo;
    row.querySelector('.dep-time').textContent = hhmm(new Date(now.getTime() + min * 60000));
    row.querySelector('.dep-eta').textContent = min === 0 ? 'In partenza' : min + ' min';
  });
}

aggiornaApp();
setInterval(aggiornaApp, 10000);
