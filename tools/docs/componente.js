// Generează docs/componente.md din fișierele <nume>.component.yml.
// Rulare: npm run docs:componente (după ce adaugi, ștergi sau schimbi o componentă).
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { getComponents, ROOT, THEME_NAME } from '../lib/theme.js';

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();

const rows = getComponents()
  .map((c) => {
    const y = YAML.parse(fs.readFileSync(c.ymlFile, 'utf8')) ?? {};
    const props = Object.keys(y.props?.properties ?? {});
    const slots = Object.keys(y.slots ?? {});
    return {
      id: `${THEME_NAME}:${c.name}`,
      group: y.group ?? '—',
      status: y.status ?? '—',
      version: y.version ?? '—',
      prefix: c.cssPrefix ?? '—',
      dir: rel(c.dir),
      description: esc(y.description),
      props,
      slots,
      js: fs.existsSync(path.join(c.dir, `${c.name}.js`)),
    };
  })
  .sort((a, b) => a.group.localeCompare(b.group) || a.id.localeCompare(b.id));

const groups = [...new Set(rows.map((r) => r.group))];
let out = `# Componente

> Fișier generat de \`npm run docs:componente\` din fișierele \`.component.yml\`. Nu-l edita de mână.

${rows.length} componente. **Prefix CSS** apare doar la componentele aliniate (au \`css_prefix\` în \`<nume>.md\`); la ele regulile Stylelint sunt erori. Înainte să creezi o componentă nouă, caută aici una care face deja ce îți trebuie.

`;
for (const g of groups) {
  out += `## ${g}\n\n| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |\n|---|---|---|---|---|---|\n`;
  for (const r of rows.filter((x) => x.group === g)) {
    out += `| \`${r.id}\` | ${r.status} | ${r.version} | ${r.prefix === '—' ? '—' : `\`${r.prefix}\``} | ${r.js ? 'da' : '—'} | ${r.description} |\n`;
  }
  out += '\n';
}
out += `## Props și slots\n\n`;
for (const r of rows) {
  out += `- \`${r.id}\` (\`${r.dir}\`): props ${r.props.length ? r.props.map((p) => `\`${p}\``).join(', ') : '—'}; slots ${r.slots.length ? r.slots.map((s) => `\`${s}\``).join(', ') : '—'}\n`;
}
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/componente.md'), out);
console.log(`docs/componente.md: ${rows.length} componente`);
