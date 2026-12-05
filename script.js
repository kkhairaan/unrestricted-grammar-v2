// Tempel link YouTube di sini (https://www.youtube.com/watch?v=...) atau path video lokal (assets/video.mp4)
const VIDEO_URL = "";

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) {} };
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
let L = ls('lang') === 'en' ? 'en' : 'id'; const tr = (a, b) => L === 'en' ? b : a, R = [];

const EN = {
n0: 'Chomsky Hierarchy', h0: 'Formal Language &amp; Automata Theory',
h1: 'The most general grammar in the Chomsky hierarchy. Its production rules have almost no restrictions, making it as powerful as a Turing Machine.',
h2: 'Start learning', h3: 'Try the interactive lab',
o0: 'What is an Unrestricted Grammar?',
o1: 'An unrestricted grammar (Type‑0, or phrase‑structure grammar) generates strings through production rules with no restriction on their shape. Compared with Types 1, 2 and 3, both sides of a rule can be any sequence of symbols. The only requirement: the left side is non‑empty and contains at least one nonterminal.',
o2: '<li><code>N</code> nonterminals (can be rewritten), <code>Σ</code> terminals (appear in the final string)</li><li><code>P</code> rules <code>α → β</code> with <code>α ∈ V*NV*</code>, <code>β ∈ V*</code>; <code>S ∈ N</code> is the start symbol</li><li>β may be shorter than α, even ε, so strings can shrink</li>',
o3: 'The generated languages are called <b>recursively enumerable</b> and are exactly as powerful as Turing Machines.',
o4: 'Derivation of aⁿbⁿcⁿ (n = 2), step by step', b0: 'Back', b1: 'Next', b2: 'Restart',
c0: 'How Type‑0 differs from the other three grammars',
c1: 'Chomsky split grammars into four types by the shape of their rules. The lower the type number, the looser the rules and the more powerful the language.',
c2: '<li><b>Type 3:</b> right side is one terminal followed by at most one nonterminal.</li><li><b>Type 2:</b> left side is exactly one nonterminal, right side is free.</li><li><b>Type 1:</b> right side may not be shorter than the left side.</li><li><b>Type 0:</b> no length limit; symbols may be erased (<code>AB → ε</code>).</li>',
r0: 'How production rules work',
r1: 'A rule <code>α → β</code> means: if the substring <code>α</code> appears anywhere in the string, it may be replaced by <code>β</code>. One replacement is one derivation step (<code>⇒</code>).',
r2: '<li>Start from the start symbol <code>S</code>.</li><li>Find a substring matching the left side of a rule and replace it with the right side.</li><li>Repeat until only terminals remain. That string belongs to the language.</li>',
r3: 'Rewrite Lab: apply your own rules', r4: 'Uppercase = nonterminal, lowercase = terminal, ε = empty, | = alternative. Starts from S.',
r7: 'Membership test: can this string be derived from S?', r8: 'Test',
r9: 'Rule classifier: which Chomsky type is it?',
r10: 'Write one rule (| allowed). The result is the strictest type that every alternative satisfies. Try: <code>S → aS | b</code>, <code>aB → ab</code>, <code>A → aAb</code>.',
t0: 'The machine that recognizes Type‑0 languages',
t1: 'Yes: the Turing Machine (TM) — an infinite tape, a read/write head and a set of states. A transition <code>δ(q, a) = (p, b, L/R)</code> reads a symbol, writes a symbol, then moves.',
t2: '<li><b>Grammar → TM:</b> the TM keeps a derivation on its tape, picks a rule <code>α → β</code> and a position, and replaces the substring. If the result equals the input <code>w</code>, it accepts.</li><li><b>TM → grammar:</b> the grammar generates a random string plus a configuration code, simulates the TM, and erases the markers if the TM reaches accept.</li>',
t3: 'A TM always halts for <code>w ∈ L</code>, but may run forever for <code>w ∉ L</code>. That is why Type‑0 is called <b>semi‑decidable</b>.',
t4: 'TM simulator: aⁿbⁿ (n ≥ 1)', t5: 'Step', t6: 'Run',
t8: 'Strategy: mark an a with X, find the first b and mark it Y, repeat. When everything is marked, the machine accepts.',
a0: 'About the author', z0: 'Test your understanding' };
$$('[data-k]').forEach(e => e.dataset.id = e.innerHTML);
function setLang(l) {
  L = l; ls('lang', l); document.documentElement.lang = l; $('#lang').value = l;
  $$('[data-k]').forEach(e => e.innerHTML = l === 'en' ? EN[e.dataset.k] : e.dataset.id);
  R.forEach(f => f());
}
$('#lang').onchange = e => setLang(e.target.value);
document.documentElement.dataset.theme = ls('th') === 'light' ? 'light' : 'dark';
$('#tb').onclick = () => { const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = t; ls('th', t); };

const bar = $('#bar'), links = $$('nav a');
addEventListener('scroll', () => { bar.style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%'; });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => io.observe(s));

// Video
function vid() {
  const b = $('#vbox'), u = VIDEO_URL.trim(), m = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  b.innerHTML = m ? `<iframe src="https://www.youtube.com/embed/${m[1]}" title="Video" allowfullscreen loading="lazy"></iframe>`
    : /\.(mp4|webm)$/i.test(u) ? `<video src="${u}" controls preload="metadata"></video>`
    : `<div class="noV"><b>▶</b><p>${tr('Video belum dipasang. Isi VIDEO_URL di script.js.', 'Video not set yet. Fill VIDEO_URL in script.js.')}</p></div>`;
}
R.push(vid);

// Derivasi aⁿbⁿcⁿ
const D = [["S", "mulai", "start"], ["aSBC", "S → aSBC", "S → aSBC"], ["aaBCBC", "S → aBC", "S → aBC"], ["aaBBCC", "CB → BC", "CB → BC"], ["aabBCC", "aB → ab", "aB → ab"], ["aabbCC", "bB → bb", "bB → bb"], ["aabbcC", "bC → bc", "bC → bc"], ["aabbcc", "cC → cc", "cC → cc"]];
(function (el) {
  const out = $('.out', el), rl = $('.rule', el); let i = 0;
  const draw = () => {
    out.innerHTML = D.slice(0, i + 1).map((d, k) => {
      let s = d[0];
      if (k === i && k) {
        const p = D[k - 1][0]; let a = 0, b = 0;
        while (a < p.length && a < s.length && p[a] === s[a]) a++;
        while (b < p.length - a && b < s.length - a && p[p.length - 1 - b] === s[s.length - 1 - b]) b++;
        s = s.slice(0, a) + '<mark>' + s.slice(a, s.length - b) + '</mark>' + s.slice(s.length - b);
      }
      return '<div>' + (k ? '⇒ ' : '') + s + '</div>';
    }).join('');
    rl.textContent = i ? tr('Aturan dipakai: ', 'Rule used: ') + D[i][1] : tr('Mulai dari simbol awal S', 'Start from the start symbol S');
  };
  el.onclick = e => { const a = e.target.dataset.act; if (a) { i = Math.max(0, Math.min(D.length - 1, a === 'next' ? i + 1 : a === 'prev' ? i - 1 : 0)); draw(); } };
  R.push(draw);
})($('.step'));

// Rewrite Lab
const rl = $('#rl'), rf = $('#rf'), ra = $('#ra'), rm = $('#rm'); let H = ['S'];
const parse = () => rl.value.split('\n').flatMap(x => { const [a, b] = x.split(/→|->/); if (b === undefined) return []; const l = a.replace(/\s/g, ''); return b.split('|').map(r => [l, r.replace(/[\sε]/g, '')]); }).filter(r => r[0]);
function lab() {
  const c = H.at(-1), Rs = parse(), bt = [];
  rf.innerHTML = H.map((h, i) => `<div>${i ? '⇒ ' : ''}${h || 'ε'}</div>`).join('');
  Rs.forEach(([l, r], k) => { for (let i = c.indexOf(l); i >= 0; i = c.indexOf(l, i + 1)) bt.push(`<button class="chip" data-r="${k}" data-i="${i}">${l} → ${r || 'ε'} @${i + 1}</button>`); });
  ra.innerHTML = bt.slice(0, 40).join('');
  rm.textContent = !/[A-Z]/.test(c) ? tr('Selesai: string terminal ✓', 'Done: terminal string ✓') : bt.length ? tr('Pilih satu aturan dan posisi untuk diterapkan.', 'Pick a rule and position to apply.') : tr('Jalan buntu: tidak ada aturan yang cocok.', 'Dead end: no rule matches.');
}
ra.onclick = e => { const b = e.target.closest('button'); if (!b) return; const [l, r] = parse()[b.dataset.r], c = H.at(-1), i = +b.dataset.i; H.push(c.slice(0, i) + r + c.slice(i + l.length)); lab(); };
rl.oninput = () => { H = ['S']; lab(); };
$('#ru').onclick = () => { if (H.length > 1) H.pop(); lab(); };
$('#rr0').onclick = () => { H = ['S']; lab(); };
let mres = () => {};
$('#rt').onclick = () => {
  const w = $('#rw').value.trim(), Rs = parse(), max = w.length + 4, par = new Map([['S', null]]); let q = ['S'], n = 0, found = false;
  while (q.length && n++ < 20000) {
    const c = q.shift(); if (c === w) { found = true; break; }
    for (const [l, r] of Rs) for (let i = c.indexOf(l); i >= 0; i = c.indexOf(l, i + 1)) { const x = c.slice(0, i) + r + c.slice(i + l.length); if (x.length <= max && !par.has(x)) { par.set(x, c); q.push(x); } }
  }
  let a = [], p = w; if (found) while (p !== null) { a.unshift(p || 'ε'); p = par.get(p); }
  mres = () => { $('#rres').textContent = found ? tr(`✓ Bisa diturunkan (${a.length - 1} langkah): `, `✓ Derivable (${a.length - 1} steps): `) + a.join(' ⇒ ') : q.length ? tr('? Belum bisa dipastikan: pencarian dihentikan (batas 20.000 bentuk).', '? Unknown: search stopped (20,000-form limit).') : tr(`✗ Tidak bisa diturunkan (dicari sampai panjang ${max}).`, `✗ Not derivable (searched up to length ${max}).`); };
  mres();
};
R.push(lab, () => mres());

// Klasifikasi aturan
const NM = ['Unrestricted (Type 0) · Turing Machine', 'Context-sensitive (Type 1) · LBA', 'Context-free (Type 2) · PDA', 'Regular (Type 3) · FA'];
const WHY = [['sisi kanan lebih pendek dari sisi kiri (aturan penghapus)', 'right side shorter than left side (erasing rule)'], ['sisi kiri lebih dari satu simbol, string tidak memendek', 'left side has several symbols, the string never shrinks'], ['sisi kiri tepat satu nonterminal', 'left side is exactly one nonterminal'], ['bentuk linear kanan: terminal lalu paling banyak satu nonterminal', 'right-linear: terminals then at most one nonterminal']];
const ci = $('#ci'), co = $('#co');
function classify() {
  const [a, b] = ci.value.split(/→|->/);
  if (b === undefined || !/[A-Z]/.test(a)) { co.textContent = tr('Tulis aturan dengan satu panah; sisi kiri memuat ≥ 1 nonterminal (huruf besar).', 'Write a rule with one arrow; the left side needs ≥ 1 nonterminal (uppercase).'); return; }
  const l = a.replace(/\s/g, ''); let k = 3;
  b.split('|').forEach(x => { x = x.replace(/[\sε]/g, ''); k = Math.min(k, /^[A-Z]$/.test(l) ? (/^[a-z]*[A-Z]?$/.test(x) ? 3 : 2) : x.length >= l.length ? 1 : 0); });
  co.innerHTML = `<b>${NM[k]}</b><br>${WHY[k][L === 'en' ? 1 : 0]}`;
}
ci.oninput = classify; R.push(classify);

// Simulator Turing Machine untuk a^n b^n
const T = { q0: { a: ["X", "R", "q1"], Y: ["Y", "R", "q3"] }, q1: { a: ["a", "R", "q1"], Y: ["Y", "R", "q1"], b: ["Y", "L", "q2"] }, q2: { a: ["a", "L", "q2"], Y: ["Y", "L", "q2"], X: ["X", "R", "q0"] }, q3: { Y: ["Y", "R", "q3"], _: ["_", "R", "acc"] } };
(function (el) {
  const inp = $('input', el), tp = $('.tape', el), st = $('.st', el); let tape, h, q, res, timer;
  const draw = () => {
    tp.innerHTML = tape.map((c, k) => `<span class="${k === h ? 'hd' : ''}">${c === '_' ? '␣' : c}</span>`).join('');
    st.textContent = res === 'acc' ? tr('DITERIMA: mesin mencapai keadaan accept', 'ACCEPTED: the machine reached the accept state') : res === 'rej' ? tr(`DITOLAK: tidak ada transisi untuk (${q}, ${tape[h] === '_' ? 'kosong' : tape[h]})`, `REJECTED: no transition for (${q}, ${tape[h] === '_' ? 'blank' : tape[h]})`) : tr(`Keadaan ${q}, kepala di sel ${h}`, `State ${q}, head at cell ${h}`);
  };
  const reset = () => { clearInterval(timer); tape = [...inp.value.trim(), '_', '_']; h = 0; q = 'q0'; res = 0; draw(); };
  const step = () => {
    if (res) return;
    const r = (T[q] || {})[tape[h]];
    if (!r) { res = 'rej'; clearInterval(timer); return draw(); }
    tape[h] = r[0]; h += r[1] === 'R' ? 1 : -1; q = r[2];
    if (h >= tape.length - 1) tape.push('_');
    if (q === 'acc') { res = 'acc'; clearInterval(timer); }
    draw();
  };
  el.onclick = e => { const a = e.target.dataset.act; if (a === 'step') step(); else if (a === 'reset') reset(); else if (a === 'run') { if (res) reset(); clearInterval(timer); timer = setInterval(step, 500); } };
  inp.oninput = reset; reset(); R.push(draw);
})($('#tm'));

// Kuis
const Q = [
  ['Mesin pengenal bahasa Type‑0 adalah…', 'The machine that recognizes Type‑0 languages is…', ['FA', 'PDA', 'LBA', 'Turing Machine'], 3],
  ['Aturan yang hanya sah di Type‑0:', 'The rule valid only in Type‑0:', ['A → aB', 'AB → ε', 'S → aSb', 'A → a'], 1],
  ['Kelas bahasa yang dihasilkan Type‑0:', 'Language class generated by Type‑0:', ['Regular', 'Context‑free', 'Context‑sensitive', 'Recursively enumerable'], 3],
  ['Urutan inklusi hierarki Chomsky:', 'Inclusion order of the Chomsky hierarchy:', ['T3 ⊂ T2 ⊂ T1 ⊂ T0', 'T0 ⊂ T1 ⊂ T2 ⊂ T3', 'T1 ⊂ T3 ⊂ T2 ⊂ T0', 'T2 ⊂ T3 ⊂ T0 ⊂ T1'], 0],
  ['Grammar S → aS | b termasuk…', 'The grammar S → aS | b is…', ['Type 0', 'Type 1', 'Type 2', 'Type 3'], 3],
  ['Kelas terkecil yang memuat aⁿbⁿcⁿ:', 'Smallest class containing aⁿbⁿcⁿ:', ['Regular', 'Context‑free', 'Context‑sensitive', 'Finite'], 2],
  ['Syarat aturan α → β pada Type 1:', 'Condition on α → β in Type 1:', ['|α| ≤ |β|', '|α| > |β|', '|α| = 1', 'β = ε'], 0]];
(function (el) {
  let i = 0, sc = 0;
  const show = () => {
    if (i >= Q.length) { el.innerHTML = `<p class="hud">${tr('Selesai', 'Finished')}</p><h3>${tr('Skor kamu', 'Your score')}: ${sc} / ${Q.length}</h3><button class="btn" id="rq">${tr('Ulangi kuis', 'Retry')}</button>`; $('#rq').onclick = () => { i = 0; sc = 0; show(); }; return; }
    const [p1, p2, o, a] = Q[i];
    el.innerHTML = `<p class="hud">${tr('Soal', 'Question')} ${i + 1} / ${Q.length}</p><h3>${tr(p1, p2)}</h3>` + o.map((t, k) => `<button class="opt" data-q="${k}">${t}</button>`).join('') + '<p class="fb note"></p>';
    $$('.opt', el).forEach(b => b.onclick = () => {
      const k = +b.dataset.q; $$('.opt', el).forEach(n => { n.disabled = true; if (+n.dataset.q === a) n.classList.add('ok'); });
      if (k === a) sc++; else b.classList.add('no');
      $('.fb', el).innerHTML = (k === a ? tr('Benar.', 'Correct.') : tr('Kurang tepat. Jawaban benar: ', 'Not quite. Correct answer: ') + o[a]) + ' <button class="btn sm" id="nx">' + (i + 1 < Q.length ? tr('Berikutnya', 'Next') : tr('Lihat skor', 'See score')) + '</button>';
      $('#nx').onclick = () => { i++; show(); };
    });
  };
  R.push(show);
})($('#qz'));

// Pencarian
const sd = $('#sd'), si = $('#si'), sl = $('#sl');
function find() {
  const q = si.value.trim().toLowerCase();
  const hits = $$('main section').map(s => { const t = s.textContent.replace(/\s+/g, ' '); return { s, t, i: q ? t.toLowerCase().indexOf(q) : 0 }; }).filter(h => h.i >= 0);
  sl.innerHTML = hits.length ? hits.map(h => `<a href="#${h.s.id}">${esc(h.s.querySelector('h2,h1').textContent)}<small>${q ? esc('…' + h.t.slice(Math.max(0, h.i - 30), h.i + 90) + '…') : ''}</small></a>`).join('') : `<p>${tr('Tidak ditemukan.', 'No results.')}</p>`;
}
$('#sb').onclick = () => { sd.showModal(); si.focus(); find(); };
sd.onclick = e => { if (e.target === sd || e.target.closest('a')) sd.close(); };
si.oninput = find;
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); $('#sb').click(); } });

setLang(L);
