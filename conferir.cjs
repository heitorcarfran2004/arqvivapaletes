// Conferência da LP 100 Móveis de Palete: arquivos que faltam, ids duplicados, ícones sem desenho, TROCAR, checkouts e preço à mão.
//   node conferir.cjs
const fs = require('fs');
process.chdir(__dirname);
const h = fs.readFileSync('index.html', 'utf8');
const sc = h.replace(/<!--[\s\S]*?-->/g, '');
const refs = new Set();
for (const m of sc.matchAll(/(?:src|href|data-zoom|content)="([^"]+)"/g)) if (/^(img|fonts)\//.test(m[1])) if (!m[1].includes("'")) refs.add(m[1]);
for (const m of sc.matchAll(/url\((fonts\/[^)]+)\)/g)) refs.add(m[1]);
const lista = s => { const i = sc.indexOf(s + ' = ['); return i < 0 ? '' : sc.slice(i, sc.indexOf('];', i)); };
for (const n of lista('PROJ_CARROSSEL').match(/\d{3}/g) || []) for (const p of [1, 2]) refs.add(`img/paginas/P${n}-${p}.webp`);
for (const m of lista('MOVEIS').matchAll(/\['(\d{3})'/g)) refs.add(`img/fotos/P${m[1]}.webp`);
const falta = [...refs].filter(r => !fs.existsSync(r));
console.log('arquivos referenciados:', refs.size, '| faltando:', falta.length ? falta : 'nenhum');
const ids = {}; for (const m of sc.matchAll(/id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
const dup = Object.entries(ids).filter(([, v]) => v > 1); console.log('ids duplicados:', dup.length ? dup : 'nenhum');
const usos = [...new Set([...sc.matchAll(/href="#(i-[a-z]+)"/g)].map(m => m[1]))];
const sym = [...sc.matchAll(/symbol id="(i-[a-z]+)"/g)].map(m => m[1]);
console.log('ícones sem symbol:', usos.filter(u => !sym.includes(u)).length ? usos.filter(u => !sym.includes(u)) : 'nenhum');
const L = JSON.parse((sc.match(/var LISTA = (\[[\s\S]*?\]);/) || [, '[]'])[1]); console.log('projetos na lista:', L.length, L.length === 100 ? 'ok' : 'ATENÇÃO: a página promete 100');
console.log('\nAinda com TROCAR:'); h.split(/\r?\n/).forEach((l, i) => { if (/TROCAR/.test(l)) console.log('  linha ' + (i + 1) + ': ' + l.trim().slice(0, 110)); });
for (const v of ['CHECKOUT_URL', 'CHECKOUT_COMPLETO', 'LINK_SAIDA', 'PIXEL_META_ID']) { const i = h.indexOf('window.' + v + ' = '); console.log(v + ':', h.slice(i, h.indexOf(';', i))); }
console.log('seletor do back redirect (pay.wiapy.com):', /a\[href\*="pay\.wiapy\.com"\]/.test(h) ? 'ok' : 'FALTA');
