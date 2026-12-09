// Generează docs/tokeni.md din css/tokens/*.css (nivelul 1).
// Rulare: npm run docs:tokeni (după ce adaugi, ștergi sau schimbi un token).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, TOKEN_FILES } from '../lib/theme.js';

const titles = {
  palette: 'Paleta (valori brute; componentele nu o citesc direct)',
  colors: 'Culori pe roluri',
  typography: 'Tipografie',
  spacing: 'Spațieri, raze, borduri, lățimi de ecran',
  effects: 'Efecte (inelul de focus, umbre)',
};

let out = `# Tokenuri

> Fișier generat de \`npm run docs:tokeni\` din \`css/tokens/\`. Nu-l edita de mână.

Folosește numai tokenuri din această listă. Dacă îți lipsește unul, nu-l inventa: întreabă.

`;
for (const file of TOKEN_FILES) {
  const name = path.basename(file, '.css');
  const css = fs.readFileSync(file, 'utf8').replace(/\/\*\*[\s\S]*?\*\//, '');
  out += `## ${titles[name] ?? name} (\`css/tokens/${name}.css\`)\n\n| Token | Valoare |\n|---|---|\n`;
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of plain.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out += `| \`${m[1]}\` | \`${m[2].replace(/\s+/g, ' ').trim().replace(/\|/g, '\\|')}\` |\n`;
  }
  out += '\n';
}
fs.writeFileSync(path.join(ROOT, 'docs/tokeni.md'), out);
console.log('docs/tokeni.md scris');
