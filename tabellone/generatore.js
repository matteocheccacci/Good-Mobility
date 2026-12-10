// Generatore casuale di treni per la linea Milano Cadorna – Saronno – Varese – Laveno.
// Numeri treno reali (orario Trenord 2026, fonte e656.net): dispari verso Varese/Laveno, pari verso Milano.
// Fermate in ordine da Milano: verificale sul sito Trenord se cambia l'orario.
const LINEE = {
  RE1: {
    fermate: ['Milano Cadorna', 'Milano Domodossola', 'Milano Bovisa Politecnico', 'Saronno', 'Tradate', 'Malnate',
      'Varese Nord', 'Varese Casbeno', 'Morosolo-Casciago', 'Barasso-Comerio', 'Gavirate', 'Cocquio-Trevisago',
      'Gemonio', 'Cittiglio', 'Laveno M. Lago'],
    numeri: { daMilano: [19, 55], versoMilano: [20, 40, 56, 70, 2016] }
  },
  R22: {
    fermate: ['Milano Cadorna', 'Milano Domodossola', 'Milano Bovisa Politecnico', 'Saronno', 'Gerenzano-Turate',
      'Cislago', 'Mozzate', 'Locate Varesino-Carbonate', 'Abbiate Guazzone', 'Tradate', 'Venegono Inferiore',
      'Venegono Superiore-Castiglione Olona', 'Vedano Olona', 'Malnate', 'Varese Nord'],
    numeri: { daMilano: [10017, 12021], versoMilano: [10010, 10022, 12018] }
  }
};

const pick = a => a[Math.floor(Math.random() * a.length)];

// Restituisce un oggetto nello stesso formato che manderebbe il backend.
function trenoCasuale(adesso = new Date()) {
  const categoria = pick(Object.keys(LINEE)), L = LINEE[categoria], versoMilano = Math.random() < 0.5;
  const f = versoMilano ? [...L.fermate].reverse() : L.fermate;
  const n = pick([10, 6, 5, 4]), privacy = Math.floor(Math.random() * n);
  const carrozze = Array.from({ length: n }, (_, i) => i === privacy ? 'arancione' : pick(['verde', 'giallo', 'rosso']));
  const min = 2 + Math.floor(Math.random() * 28);
  const p = x => String(x).padStart(2, '0');
  const ora = m => { const t = new Date(adesso.getTime() + m * 60000); return p(t.getHours()) + ':' + p(t.getMinutes()); };
  const numeri = versoMilano ? L.numeri.versoMilano : L.numeri.daMilano, numero = pick(numeri);
  const treno = { ora: ora(min), categoria, numero: String(numero), destinazione: f[f.length - 1], fermate: f.slice(1) };
  const caso = Math.random();
  if (caso < 0.15) {
    // soppresso: niente carrozze, si indica il treno successivo della stessa linea e direzione
    const alt = numeri.find(x => x !== numero) ?? numero;
    treno.stato = 'Soppresso';
    treno.colore_stato = 'rosso';
    treno.lampeggia = true;
    treno.alternativa = `Segue ${categoria} ${alt} delle ${ora(min + 15 + Math.floor(Math.random() * 16))}`;
  } else {
    treno.ritardo = caso < 0.5 ? pick([2, 3, 5, 7, 10, 12, 15, 20, 25, 35]) : 0;
    treno.carrozze = carrozze;
  }
  return { treni: [treno] };
}
