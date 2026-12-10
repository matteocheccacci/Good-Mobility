// Verifica del generatore: node test-generatore.js
const a = require('assert');
const src = require('fs').readFileSync(__dirname + '/generatore.js', 'utf8');
const trenoCasuale = new Function(src + ';return trenoCasuale')();
let soppressi = 0, ritardi = 0;
for (let i = 0; i < 5000; i++) {
  const t = trenoCasuale().treni[0];
  const dest = t.categoria === 'RE1' ? ['Milano Cadorna', 'Laveno M. Lago'] : ['Milano Cadorna', 'Varese Nord'];
  a(dest.includes(t.destinazione));
  a.strictEqual(t.fermate.at(-1), t.destinazione);
  a.strictEqual(+t.numero % 2 === 0, t.destinazione === 'Milano Cadorna'); // pari verso Milano
  if (t.stato === 'Soppresso') {
    soppressi++;
    a(!t.carrozze && /^Segue (RE1|R22) \d+ delle \d\d:\d\d$/.test(t.alternativa));
  } else {
    if (t.ritardo > 0) ritardi++;
    a([10, 6, 5, 4].includes(t.carrozze.length));
    a.strictEqual(t.carrozze.filter(c => c === 'arancione').length, 1); // una sola carrozza privacy
    a(t.carrozze.every(c => ['verde', 'giallo', 'rosso', 'arancione'].includes(c)));
  }
}
a(soppressi > 0 && ritardi > 0);
console.log('OK', { soppressi, ritardi });
