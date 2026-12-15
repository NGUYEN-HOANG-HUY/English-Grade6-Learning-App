// Progress charts for every role, drawn with plain HTML/CSS/SVG (no library).
const Charts = (() => {
  const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const pct = (part, whole) => whole ? Math.round(100 * part / whole) : 0;
  const weekday = ['CN','T2','T3','T4','T5','T6','T7'];

  // Last `days` days (UTC, matching SQLite CURRENT_TIMESTAMP), oldest first.
  function byDay(list = [], days = 7, today = new Date(), isGood = item => !!item.correct) {
    const out = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
      out.push({ key: d.toISOString().slice(0,10), label: weekday[d.getUTCDay()], good: 0, total: 0 });
    }
    for (const item of list) {
      const day = out.find(d => d.key === String(item.at).slice(0,10));
      if (day) { day.total++; if (isGood(item)) day.good++; }
    }
    return out;
  }

  // done = passed once; tried = attempted, never all correct; todo = no attempt. history is newest first.
  function chapterStates(units = [], completed = [], history = []) {
    return units.map(u => {
      const last = history.find(h => h.unitId === u.id);
      const state = completed.includes(u.id) ? 'done' : last ? 'tried' : 'todo';
      return { id: u.id, title: u.title, term: u.term, state, last: last ? { correct: Number(last.correct), total: Number(last.total) } : null };
    });
  }

  const short = u => /^Review \d/.test(u.title) ? 'R' + u.title.slice(7) : 'C' + u.id;
  const stateText = { done: 'Đã xong', tried: 'Đang làm', todo: 'Chưa học' };

  function stats(items) {
    return `<div class="stats">${items.map(s => `<div class="stat"><span class="muted">${esc(s.label)}</span>
      <b>${esc(s.value)}${s.of !== undefined ? `<span class="muted"> / ${esc(s.of)}</span>` : ''}</b>${s.sub ? `<span class="muted">${esc(s.sub)}</span>` : ''}</div>`).join('')}</div>`;
  }

  function legend(items) {
    return `<div class="legend">${items.map(([cls, text]) => `<span><i class="${cls}"></i>${esc(text)}</span>`).join('')}</div>`;
  }

  function chapterMap(states) {
    return [1, 2].map(t => {
      const list = states.filter(s => s.term === t);
      return `<div class="stack tight"><span class="muted">Tập ${t} · ${list.filter(s => s.state === 'done').length}/${list.length} chương</span>
        <div class="chmap">${list.map(s => `<span class="cell ${s.state}" title="Chương ${s.id}: ${esc(s.title)} · ${stateText[s.state]}">
          <b>${short(s)}</b><small>${stateText[s.state]}</small></span>`).join('')}</div></div>`;
    }).join('') + legend([['done','Đã xong'],['tried','Đang làm'],['todo','Chưa học']]);
  }

  // Vertical columns. Each item: {label, good, total, title}. Wrong part sits on top of the correct part.
  function columns(items, { max, caption, goodText = 'Đúng', badText = 'Sai', totalOnly = false } = {}) {
    const top = max || Math.max(1, ...items.map(i => i.total));
    const summary = items.map(i => `${i.label}: ${i.good}/${i.total}`).join(', ');
    return `<div class="cols" role="img" aria-label="${esc(caption + ': ' + summary)}">${items.map(i => `
      <div class="col" title="${esc(i.title || i.label)} · ${i.good}/${i.total}">
        <span class="num">${!i.total ? '–' : totalOnly ? i.total : i.good + '/' + i.total}</span>
        <div class="bar"><i class="bad" style="height:${pct(i.total - i.good, top)}%"></i><i class="good" style="height:${pct(i.good, top)}%"></i></div>
        <span class="lbl">${esc(i.label)}</span></div>`).join('')}</div>${legend([['good', goodText], ['bad', badText]])}`;
  }

  // Horizontal bars. Each item: {label, value, max}.
  function bars(items) {
    return `<div class="stack tight">${items.map(i => `<div class="hbar"><span>${esc(i.label)}</span>
      <span class="track" role="img" aria-label="${esc(i.label)}: ${i.value}/${i.max}"><i style="width:${pct(i.value, i.max)}%"></i></span>
      <b>${i.value}/${i.max}</b></div>`).join('')}</div>`;
  }

  function ring(part, whole, label) {
    const p = pct(part, whole), c = 2 * Math.PI * 50;
    return `<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${esc(label)}: ${p}%">
      <circle cx="60" cy="60" r="50" fill="none" stroke="#e4e8ee" stroke-width="14"/>
      <circle cx="60" cy="60" r="50" fill="none" stroke="#08736a" stroke-width="14" stroke-linecap="round"
        stroke-dasharray="${(c * p / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 60 60)" ${p ? '' : 'visibility="hidden"'}/>
      <text x="60" y="58" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${p}%</text>
      <text x="60" y="78" text-anchor="middle" font-size="12" fill="#526667">${part}/${whole} chương</text></svg>`;
  }

  // Teacher heat map: students × chapters.
  function heatmap(students, units, assigned = []) {
    const head = units.map(u => `<th scope="col" title="Chương ${u.id}: ${esc(u.title)}${assigned.includes(u.id) ? ' · đã giao' : ''}"
      class="${assigned.includes(u.id) ? 'given' : ''}">${short(u)}</th>`).join('');
    const rows = students.map(s => {
      const cells = chapterStates(units, s.completed, s.history).map(c => `<td>${
        c.state === 'done' ? '<span class="cell done">Đạt</span>'
        : c.state === 'tried' ? `<span class="cell tried">${c.last.correct}/${c.last.total}</span>`
        : '<span class="na">–</span>'}</td>`).join('');
      return `<tr><th scope="row">${esc(s.name)}</th>${cells}<td><b>${s.completed.length}</b></td></tr>`;
    }).join('');
    return `<div class="scroll"><table class="heat"><thead><tr><th scope="col">Học sinh</th>${head}<th scope="col">Xong</th></tr></thead>
      <tbody>${rows}</tbody></table></div>${legend([['done','Đúng hết – hoàn thành'],['tried','Đã làm, còn câu sai (lượt gần nhất)'],['todo','Chưa làm']])}
      <p class="muted">Tên chương có gạch dưới là chương đã giao cho lớp.</p>`;
  }

  return { pct, byDay, chapterStates, stats, legend, chapterMap, columns, bars, ring, heatmap, short };
})();
