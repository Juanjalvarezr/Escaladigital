// Analiza la longitud del contenido de cada lección en src/data/modules/*.module.ts
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', 'src', 'data', 'modules');

const files = fs.readdirSync(DIR).filter(f => f.endsWith('.module.ts'));
const report = [];

for (const f of files) {
  const src = fs.readFileSync(path.join(DIR, f), 'utf8');
  // cada lección: { "id": "lesson-N", ... "content": "..." }
  const re = /"id":\s*"lesson-\d+"[\s\S]*?"content":\s*"((?:[^"\\]|\\.)*)"/g;
  const lens = [];
  let m;
  while ((m = re.exec(src))) lens.push(m[1].length);
  const avg = lens.length ? Math.round(lens.reduce((a, b) => a + b, 0) / lens.length) : 0;
  report.push({ f, lens, avg, min: lens.length ? Math.min(...lens) : 0, total: lens.length });
}

report.sort((a, b) => a.avg - b.avg);
for (const r of report) {
  console.log(r.f.padEnd(24), 'lecciones:' + r.total, 'avg:' + String(r.avg).padStart(5), 'min:' + String(r.min).padStart(5), '|', r.lens.join(','));
}
console.log('\nPeores 10 lecciones individuales:');
const all = [];
for (const r of report) {
  const src = fs.readFileSync(path.join(DIR, r.f), 'utf8');
  const re = /"title":\s*"([^"]+)"[\s\S]*?"content":\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(src))) all.push({ mod: r.f, title: m[1].slice(0, 45), len: m[2].length });
}
all.sort((a, b) => a.len - b.len);
all.slice(0, 10).forEach(l => console.log(String(l.len).padStart(5), l.mod.padEnd(24), l.title));
