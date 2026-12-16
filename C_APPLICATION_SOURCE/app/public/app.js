const $ = s => document.querySelector(s);
const main = $('main');
const art = $('#art').innerHTML;
const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const roles = {student:'Học sinh',teacher:'Giáo viên',parent:'Phụ huynh',admin:'Quản trị viên'};
const btn = (text,action,cls='') => `<button type="button" class="${cls}" data-do="${esc(action)}">${text}</button>`;
let state, unit, term = 1, index = 0, answers = {}, busy = false, timer, skill = 'listening', recorder;
const skillNames = {listening:'🎧 Nghe',speaking:'🗣 Nói',reading:'📖 Đọc',writing:'✍️ Viết'};
function notice(text) {
  $('#notice').textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => $('#notice').textContent = '', 5500);
}
function render(html) {
  window.speechSynthesis?.cancel();
  if (recorder?.state === 'recording') recorder.stop();
  main.innerHTML = `<div class="stack">${html}</div>`;
  main.focus();
  window.scrollTo(0,0);
}
async function api(path, body) {
  const r = await fetch('/api/'+path, body ? {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)} : {});
  const data = await r.json();
  if (r.status === 401 && path !== 'login') {
    login();
    throw new Error(state ? 'Hãy đăng nhập lại.' : '');
  }
  if (!r.ok) throw new Error(path === 'login' && r.status === 401 ? 'Tên đăng nhập hoặc mật khẩu chưa đúng.' : data.error || 'Không thực hiện được thao tác.');
  return data;
}
function login() {
  state = unit = null;
  term = 1;
  answers = {};
  $('#profile').textContent = '';
  render(`<section class="welcome"><div class="stack"><small>Global Success · Tiếng Anh 6</small>
    <h1>Khám phá tiếng Anh<br>từng ngày.</h1><p>Học theo từng chương, luyện bốn kỹ năng và xem lại tiến bộ của em.</p>${art}</div>
    <form id="login" class="card stack"><h2>Đăng nhập</h2>
    <label>Tài khoản<select name="username">${Object.entries(roles).map(([id,name])=>`<option value="${id}">${name} · ${id}</option>`).join('')}</select></label>
    <label>Mật khẩu<input type="password" required name="password" autocomplete="current-password" maxlength="128"></label>
    <button class="primary">Đăng nhập →</button><p class="muted">Dùng mật khẩu được cấp cho tài khoản của bạn.</p></form></section>`);
}
function accountForm() {
  render(`<section class="card stack"><h1>Tài khoản của tôi</h1>
    <p>${esc(roles[state.user.role])}</p><form id="account" class="stack">
    <label>Tên hiển thị<input name="name" required maxlength="80" value="${esc(state.user.name)}"></label>
    <p>Để trống hai ô mật khẩu nếu chỉ sửa tên. Đổi mật khẩu sẽ đăng xuất tài khoản.
    Tệp mật khẩu demo ban đầu sẽ không cập nhật theo mật khẩu mới.</p>
    <label>Mật khẩu hiện tại<input type="password" name="currentPassword" autocomplete="current-password" maxlength="128"></label>
    <label>Mật khẩu mới<input type="password" name="newPassword" autocomplete="new-password" minlength="12" maxlength="128"></label>
    <button class="primary">Lưu tài khoản</button></form>${btn('Trở về','home')}</section>`);
}
const title = id => esc(state.units?.find(u=>u.id===id)?.title || 'Bài '+id);
const historyList = list => list?.length ? list.map(h=>`<div class="row item"><span>${title(h.unitId)}</span><b>${Number(h.correct)}/${Number(h.total)}</b></div>`).join('') : '<p>Chưa có lần nộp bài nào.</p>';
function practiceLog(list = []) {
  return `<section class="stack practice-log"><h3>Lịch sử luyện thêm</h3><p>50 lần gần nhất, không thay đổi điều kiện mở chương.</p>
    ${list.map(h=>`<div class="item"><strong>${title(h.unitId)} · ${esc(h.itemId)}</strong>
    <p>${h.correct?'Đúng':'Cần ôn lại'} · ${esc(h.kind==='practice'?'Trắc nghiệm luyện thêm':'Bài luyện bổ sung')}</p>
    <time>${esc(h.at)} UTC</time></div>`).join('')||'<p>Chưa có lần luyện thêm nào.</p>'}</section>`;
}
function glossaryForm() {
  return `<section class="card stack"><h2>Tra cứu từ vựng</h2>
    <form id="glossary" class="stack"><label>Từ tiếng Anh hoặc nghĩa tiếng Việt
    <input name="q" maxlength="100" type="search" placeholder="Ví dụ: uniform hoặc đồng phục"></label>
    <button>Tra từ</button></form><div id="glossary-results" role="status"></div></section>`;
}
function student() {
  const list = state.units.filter(u=>u.term===term);
  const done = list.filter(u=>state.completed.includes(u.id));
  const next = list.find(u=>!state.completed.includes(u.id));
  return `<section class="hero"><div class="stack"><small>Tiếng Anh 6 · Global Success</small>
    <h1>Chào ${esc(state.user.name)}!</h1><p>${done.length}/${list.length} chương đã hoàn thành trong học kỳ ${term}</p>
    <progress value="${done.length}" max="${list.length}" aria-label="Tiến độ học kỳ"></progress>
    <div>${next ? btn('Học tiếp · '+esc(next.title)+' →','unit:'+next.id,'primary') : 'Em đã hoàn thành học kỳ này!'}</div></div>${art}</section>
    ${studentProgress()}
    <div class="row"><h2>Chọn chương</h2><div class="actions">${[1,2].map(t=>`<button data-do="term:${t}" aria-pressed="${term===t}">Học kỳ ${t} · Tập ${t}</button>`).join('')}</div></div>
    <div class="grid">${list.map(u=>{
      const done = state.completed.includes(u.id), active = next?.id===u.id;
      const assigned = state.assignments?.some(a=>a.unitId===u.id);
      return `<button class="chapter ${done?'done':active?'active':''}" data-do="unit:${u.id}" ${done||active?'':'disabled'}>
        <small>Chương ${u.id}${assigned?' · Được giao':''}</small><span class="heading">${esc(u.title)}</span>
        <span class="muted"><span class="lamp"></span>${done?'Đã xong · Ôn lại':active?'Đang mở →':'Chưa mở'}</span></button>`;
    }).join('')}</div><p class="muted">Trả lời đúng tất cả câu hỏi để mở chương tiếp theo trong cùng học kỳ.</p>
    ${glossaryForm()}
    <details class="card"><summary><h2>Lịch sử làm bài</h2></summary><div class="stack">${historyList(state.history)}${practiceLog(state.practiceHistory)}</div></details>`;
}
function studentProgress() {
  const practice = state.practiceHistory || [], history = state.history || [];
  const right = practice.filter(p=>p.correct).length;
  const recent = history.slice(0,10).reverse().map(h=>{const u=state.units.find(x=>x.id===h.unitId)||{id:h.unitId,title:''};
    return {label:Charts.short(u),good:Number(h.correct),total:Number(h.total),title:'Chương '+u.id+' · '+(h.correct===h.total?'đúng hết':'còn câu sai')};});
  return `<section class="card stack"><h2>Tiến độ của em</h2>
    ${Charts.stats([
      {label:'Chương hoàn thành',value:state.completed.length,of:16,sub:Charts.pct(state.completed.length,16)+'% chương trình'},
      {label:'Lượt kiểm tra',value:history.length,sub:history.filter(h=>h.passed).length+' lượt đúng hết'},
      {label:'Luyện thêm đúng',value:Charts.pct(right,practice.length)+'%',sub:right+'/'+practice.length+' câu'},
      {label:'Sổ học tập',value:(state.journal||[]).length,sub:'chương đã ghi'}])}
    <div class="columns"><div class="stack"><h3>Bản đồ 16 chương</h3>${Charts.chapterMap(Charts.chapterStates(state.units,state.completed,history))}</div>
    <div class="stack"><h3>Điểm 10 lượt kiểm tra gần nhất</h3>${recent.length?Charts.columns(recent,{caption:'Điểm các lượt kiểm tra',goodText:'Câu đúng',badText:'Câu sai'}):'<p class="muted">Chưa có lượt kiểm tra nào.</p>'}
    <h3>Luyện thêm 7 ngày qua</h3>${Charts.columns(Charts.byDay(practice),{caption:'Luyện thêm 7 ngày',goodText:'Câu đúng',badText:'Câu sai'})}</div></div></section>`;
}
function people() {
  const teacher = state.user.role==='teacher';
  return `<h1>${teacher?'Lớp học của tôi':'Tiến độ của con'}</h1>
    ${teacher && state.students?.length ? classProgress() : ''}
    ${teacher ? `<form id="assign" class="card stack"><h2>Giao bài cho lớp</h2><label>Chọn chương<select name="unitId">${state.units.map(u=>`<option value="${u.id}">${u.id} · ${esc(u.title)}</option>`).join('')}</select></label><div><button class="primary">Giao bài</button></div>
    <p>Đã giao · ${state.assignments.map(a=>title(a.unitId)).join(', ')||'Chưa có bài'}</p></form>${videoAdmin()}` : ''}
    ${state.students?.map(s=>teacher ? `<details class="card"><summary><h2>${esc(s.name)} · Đã hoàn thành ${s.completed.length}/16 chương</h2></summary>
    <div class="stack">${historyList(s.history)}${teacherNotebook(s.journal)}${practiceLog(s.practiceHistory)}</div></details>` : childProgress(s)).join('')
      ||'<p>Chưa có học sinh được liên kết. Vui lòng liên hệ nhà trường.</p>'}${teacher?glossaryForm():''}${btn('Cập nhật tiến độ','home')}`;
}
function childProgress(s) {
  const term = t => state.units.filter(u=>u.term===t);
  const done = s.completed.length;
  return `<section class="card stack"><h2>${esc(s.name)}</h2>
    <div class="row ring-row">${Charts.ring(done,16,'Hoàn thành cả năm')}<div class="stack tight"><b>Đã hoàn thành ${done}/16 chương</b>
    <p class="muted">Một chương tính là hoàn thành khi con làm bài kiểm tra cuối chương đúng hết.</p></div></div>
    <h3>Theo từng tập sách</h3>${Charts.bars([1,2].map(t=>({label:'Tập '+t,value:term(t).filter(u=>s.completed.includes(u.id)).length,max:term(t).length})))}
    <h3>Danh sách chương</h3>${Charts.chapterMap(Charts.chapterStates(state.units,s.completed,[]))}
    <p class="muted">Phụ huynh chỉ xem số chương đã hoàn thành. Bài làm và sổ học tập của con không hiển thị ở đây.</p></section>`;
}
function classProgress() {
  const list = state.students, given = state.assignments.map(a=>a.unitId);
  const allGiven = list.filter(s=>given.length && given.every(id=>s.completed.includes(id))).length;
  const trying = list.filter(s=>Charts.chapterStates(state.units,s.completed,s.history).some(c=>c.state==='tried')).length;
  const avg = list.reduce((n,s)=>n+s.completed.length,0)/list.length;
  const shown = state.units.filter(u=>given.includes(u.id)||list.some(s=>s.completed.includes(u.id)));
  return `<section class="card stack"><h2>Tiến độ cả lớp</h2>
    ${Charts.stats([
      {label:'Sĩ số',value:list.length,sub:'học sinh'},
      {label:'Trung bình chương xong',value:avg.toFixed(1).replace('.',','),of:16},
      {label:'Xong hết bài đã giao',value:allGiven,of:list.length,sub:given.length?given.length+' chương đã giao':'Chưa giao chương nào'},
      {label:'Đang làm dở',value:trying,sub:'có lượt chưa đúng hết'}])}
    <h3>Bản đồ nhiệt: học sinh × chương</h3>${Charts.heatmap(list,state.units,given)}
    <h3>Số học sinh hoàn thành từng chương</h3>${shown.length?Charts.bars(shown.map(u=>({label:Charts.short(u)+' · '+u.title,value:list.filter(s=>s.completed.includes(u.id)).length,max:list.length}))):'<p class="muted">Chưa có chương nào được giao hoặc hoàn thành.</p>'}</section>`;
}
function teacherNotebook(entries = []) {
  return `<h3>Sổ học tập</h3>${entries.map(entry=>`<details class="item">
    <summary>${title(entry.unitId)} · ${entry.nowICan?'Đã tự đánh giá đạt':'Đang luyện tập'}</summary>
    <p><strong>Bài viết</strong> · ${esc(entry.writing)||'Chưa có'}</p>
    <p><strong>Hội thoại</strong> · ${esc(entry.communication)||'Chưa có'}</p>
    <p><strong>Dự án nhỏ</strong> · ${esc(entry.project)||'Chưa có'}</p>
    </details>`).join('')||'<p>Chưa có bài viết.</p>'}`;
}
function notebook() {
  const saved = state.journal?.find(entry=>entry.unitId===unit.id) || {};
  return `<form id="journal" class="card stack">
    <h2>Sổ học tập</h2><p>Giáo viên trong lớp có thể xem phần em lưu. Hãy dùng tên nhân vật giả khi viết.</p>
    <label>Luyện viết · Viết hai câu về chủ đề “${esc(unit.title)}” với từ mới trong bài.
      <textarea rows="3" name="writing" maxlength="4000">${esc(saved.writing)}</textarea></label>
    <label>Giao tiếp · Đóng vai hai bạn cùng lớp. Viết một câu hỏi về bài đọc và lời đáp, sau đó đọc cả hai vai.
      <textarea rows="3" name="communication" maxlength="4000" placeholder="A: …&#10;B: …">${esc(saved.communication)}</textarea></label>
    <label>Dự án nhỏ · Phác thảo một áp phích bằng tiếng Anh. Đặt tiêu đề, chọn ba từ khóa và viết một câu giới thiệu.
      <textarea rows="4" name="project" maxlength="4000">${esc(saved.project)}</textarea></label>
    <label><input type="checkbox" name="nowICan" ${saved.nowICan?'checked':''}> Now I can · Em có thể dùng từ mới để trò chuyện về chủ đề này.</label>
    <button class="primary">Lưu sổ học tập</button>
    <output class="muted">${saved.unitId?'Đã tải bài đã lưu.':'Nhớ lưu trước khi rời bài học.'}</output>
  </form>`;
}
function admin() {
  return `<h1>Quản trị lớp học</h1>${adminOverview()}<section class="card stack"><h2>Tài khoản</h2>${state.users.map(u=>`<div class="row item"><span>${esc(u.name)} · ${roles[u.role]} · ${u.active?'Đang hoạt động':'Đã khóa'}</span>
    ${u.role==='admin'?'':btn(u.active?'Khóa':'Kích hoạt','user:'+u.id)}</div>`).join('')}</section>
    <section class="card stack"><h2>Liên kết phụ huynh và học sinh</h2><p>${state.users.filter(u=>['parent','student'].includes(u.role)).map(u=>esc(u.name)).join(' ↔ ')} · ${state.linked?'Đã liên kết':'Chưa liên kết'}</p><div>${btn(state.linked?'Thu hồi liên kết':'Xác nhận đã kiểm tra và liên kết','link')}</div></section>
    ${contentAdmin()}${videoAdmin()}
    <section class="card stack"><h2>Nhật ký hoạt động</h2>${state.audit.map(a=>`<div class="row item">${esc(a.action)}<span class="muted">${esc(a.at)}</span></div>`).join('')}</section>`;
}
function adminOverview() {
  const users = state.users, active = users.filter(u=>u.active).length;
  return `<section class="card stack"><h2>Tổng quan</h2>
    ${Charts.stats([
      {label:'Tổng tài khoản',value:users.length},
      {label:'Đang hoạt động',value:active,of:users.length},
      {label:'Đã khóa',value:users.length-active},
      {label:'Liên kết phụ huynh – học sinh',value:state.linked?'Đã liên kết':'Chưa liên kết'}])}
    <div class="columns"><div class="stack"><h3>Tài khoản theo vai trò (đang hoạt động / tổng)</h3>
    ${Charts.bars(Object.entries(roles).map(([role,label])=>{const list=users.filter(u=>u.role===role);return {label,value:list.filter(u=>u.active).length,max:list.length};}))}</div>
    <div class="stack"><h3>Hoạt động 7 ngày qua</h3>
    ${Charts.columns(Charts.byDay(state.audit,7,new Date(),a=>!/^(Khóa|Thu hồi) /.test(a.action)),{caption:'Số hoạt động mỗi ngày',goodText:'Hoạt động thường',badText:'Khóa / thu hồi',totalOnly:true})}
    <p class="muted">Tính trên 50 dòng nhật ký gần nhất.</p></div></div></section>`;
}
function contentAdmin() {
  return `<section class="card stack"><h2>Học liệu bổ sung</h2>
    <form id="content-single" class="stack">
      <label>Mã học liệu<input name="stable_key" required maxlength="64" pattern="[a-zA-Z0-9_-]+"></label>
      <label>Chương<select name="unitId">${state.units.map(u=>`<option value="${u.id}">${esc(u.title)}</option>`).join('')}</select></label>
      <label>Tiêu đề<input name="title" required maxlength="120"></label>
      <label>Nội dung<textarea name="text" required maxlength="4000" rows="4"></textarea></label>
      <label>Nguồn hoặc người biên soạn<input name="source" required maxlength="500"></label>
      <button>Tạo bản nháp</button>
    </form>
    <details><summary>Nhập nhiều học liệu từ JSON</summary>
      <p>Tệp dưới 200 KB. Dùng cấu trúc bên dưới. Nội dung nhập cần được xem lại trước khi phát hành.</p>
      <pre style="white-space:pre-wrap;overflow-wrap:anywhere;">${esc(JSON.stringify({items:[{stable_key:'school_extra',unitId:1,title:'At school',text:'An original reading.',source:'Nhóm biên soạn'}]},null,2))}</pre>
      <form id="content-file" class="stack"><label>Chọn tệp JSON<input type="file" name="file" accept=".json,application/json" required></label><button>Nhập bản nháp từ tệp</button></form>
    </details>
    <h3>Bản nháp chờ duyệt</h3>${(state.drafts||[]).map(d=>`<details class="item" data-draft="${d.id}">
      <summary>${esc(d.title)} · Phiên bản ${d.version}</summary><p>Chương ${d.unitId} · ${esc(d.stable_key)}</p>
      <p style="white-space:pre-wrap">${esc(d.text)}</p><p>Nguồn · ${esc(d.source)}</p>
      ${btn('Đã kiểm tra · Phát hành','publish:'+d.id)}</details>`).join('')||'<p>Không có bản nháp.</p>'}
    <p>${(state.resources||[]).length} học liệu đã phát hành. Khi sửa nội dung, nhập lại cùng mã để tạo phiên bản mới.</p>
    </section>`;
}
function resources() {
  const items=(state.resources||[]).filter(item=>item.unitId===unit.id);
  return items.length ? `<section class="card stack"><h2>Học liệu bổ sung</h2>${items.map(item=>`<article><h3>${esc(item.title)}</h3><p style="white-space:pre-wrap">${esc(item.text)}</p><p class="muted">Nguồn · ${esc(item.source)}</p></article>`).join('')}</section>` : '';
}
async function home() {
  state = await api('state');
  if (!state.user) return login();
  const {name,role} = state.user;
  $('#profile').innerHTML = `<span>${esc(name)} · ${roles[role]}</span>${btn('Tài khoản','account')}${btn('Đăng xuất','logout')}`;
  render(role==='student'?student():role==='admin'?admin():people());
}
function extraExercises() {
  const items = (state.exercises || []).filter(item=>item.unitId===unit.id);
  if (!items.length) return '';
  const labels = {
    true_false:'Đúng hay sai', multi:'Chọn nhiều đáp án', fill:'Điền từ', match:'Ghép đôi',
    order:'Sắp xếp', group:'Phân nhóm', label:'Gắn nhãn', tick:'Đánh dấu', correction:'Sửa lỗi', crossword:'Ô chữ',
  };
  return `<h2>Luyện tập theo dạng câu hỏi</h2><p>Bài luyện thêm không tính vào điểm mở chương.</p>
    ${items.map((item,i)=>`<form class="card stack" data-exercise="${esc(item.id)}" aria-labelledby="exercise-${i}">
      <small>${labels[item.type] || 'Luyện tập'}</small><h3 id="exercise-${i}">${esc(item.prompt)}</h3>
      ${item.options.length ? `<ol id="options-${i}">${item.options.map(option=>`<li>${esc(option)}</li>`).join('')}</ol>` : ''}
      <label>Câu trả lời<input name="answer" required maxlength="100" autocomplete="off" aria-describedby="exercise-${i}${item.options.length?' options-'+i:''}"></label>
      <button>Kiểm tra câu trả lời</button><output role="status"></output>
      </form>`).join('')}`;
}
function videos(kind) {
  const items = (state.videos || []).filter(v=>v.unitId===unit.id && v.skill===kind && v.visible);
  return items.map(v=>`<figure class="video"><iframe src="${esc(v.embed)}" title="${esc(v.title)}" loading="lazy"
    allow="fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"
    sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"></iframe>
    <figcaption>${esc(v.title)} · ${v.system?'Nhà trường':'Giáo viên lớp'}</figcaption></figure>`).join('')
    || '<p class="muted">Chưa có video cho kỹ năng này.</p>';
}
function skillsSection() {
  const panels = {
    listening: `<p>Nghe một lần, sau đó nghe chậm và đọc thầm theo.</p>
      <div class="actions">${btn('▶ Nghe đoạn văn','listen')}${btn('Nghe chậm','slow')}${btn('Dừng','stop')}</div>
      <details><summary>Xem đoạn văn</summary><p lang="en">${esc(unit.reading)}</p></details>`,
    speaking: `<p>Xem video mẫu, đọc to đoạn văn rồi ghi âm để tự nghe lại. Bản ghi chỉ nằm trên máy của em.</p>
      <p lang="en">${esc(unit.reading)}</p>
      <div class="actions">${btn('🎙 Ghi âm','record')}${btn('■ Dừng ghi','stoprec')}</div>
      <audio id="recording" controls hidden></audio>`,
    reading: `<p lang="en">${esc(unit.reading)}</p><p>Đọc kỹ, gạch chân từ mới rồi trả lời câu hỏi đọc hiểu trong bài kiểm tra.</p>`,
    writing: `<p>Xem video mẫu, sau đó luyện viết trong phần <b>Sổ học tập · Luyện viết</b> bên dưới.</p>`,
  };
  return `<section class="card stack"><h2>Bốn kỹ năng</h2>
    <div class="actions" role="tablist">${Object.entries(skillNames).map(([k,name])=>
      `<button type="button" role="tab" data-do="skill:${k}" aria-selected="${skill===k}">${name}</button>`).join('')}</div>
    ${Object.entries(panels).map(([k,html])=>`<div role="tabpanel" class="stack" data-skill-panel="${k}" ${skill===k?'':'hidden'}>
      ${html}${videos(k)}</div>`).join('')}</section>`;
}
function videoAdmin() {
  const admin = state.user.role==='admin';
  const mine = (state.videos||[]).filter(v=>v.system===admin);
  return `<section class="card stack"><h2>${admin?'Video hệ thống (mọi lớp)':'Video cho lớp của tôi'}</h2>
    <p>Chỉ dán link https của YouTube, Vimeo hoặc Google Drive. Video phải do thầy cô tự làm hoặc có quyền sử dụng; không đăng lại video, audio của sách.</p>
    <form id="video-add" class="stack">
      <label>Chương<select name="unitId">${state.units.map(u=>`<option value="${u.id}">${u.id} · ${esc(u.title)}</option>`).join('')}</select></label>
      <label>Kỹ năng<select name="skill">${Object.entries(skillNames).map(([k,name])=>`<option value="${k}">${name}</option>`).join('')}</select></label>
      <label>Tiêu đề<input name="title" required maxlength="120"></label>
      <label>Đường dẫn video<input name="url" type="url" required maxlength="500" placeholder="https://youtu.be/…"></label>
      <button class="primary">Thêm video</button></form>
    ${mine.map(v=>`<div class="row item"><span>${title(v.unitId)} · ${skillNames[v.skill]} · ${esc(v.title)}${v.visible?'':' · Đang ẩn'}</span>
      ${btn(v.visible?'Ẩn':'Hiện','video:'+v.id)}</div>`).join('')||'<p>Chưa có video.</p>'}</section>`;
}
function lesson() {
  const exercises = (state.practice || []).filter(p=>p.unitId===unit.id);
  render(`<div>${btn('← Chọn chương','home')}</div><h1>${esc(unit.title)}</h1>
    <div class="columns"><div class="stack"><section class="card stack"><h2>Từ vựng</h2><p>${esc(unit.vocabulary)}</p>
    <h2>Ngữ pháp</h2><p>${esc(unit.grammar)}</p></section>
    ${skillsSection()}${resources()}${notebook()}
    ${exercises.map((p,i)=>`<form class="card stack" data-practice="${i}">
      <small>Luyện thêm · Không tính điểm</small><h3>${esc(p.prompt)}</h3>
      <label>Đáp án<select name="choice" required><option value="">Chọn một đáp án</option>
      ${p.options.map((option,j)=>`<option value="${j}">${esc(option)}</option>`).join('')}</select></label>
      <button>Kiểm tra</button><output role="status"></output></form>`).join('')}</div>
    <div class="stack"><section class="card stack"><h2>Thử sức</h2><p>${unit.questions.length} câu hỏi · Đúng hết để mở chương mới.</p>${btn('Bắt đầu làm bài →','quiz','primary')}</section>
    <form class="card stack" id="tutor"><h2>Gia sư AI</h2><label>Em cần gợi ý gì?<textarea name="message" required maxlength="240" placeholder="Giải thích ngữ pháp bài này…"></textarea></label>
    <button>Nhận gợi ý</button><p id="hint" role="status"></p></form></div></div>${extraExercises()}`);
}
function question() {
  const q = unit.questions[index];
  const last = index === unit.questions.length-1;
  render(`<div class="row">${btn('← Bài học','lesson')}<strong>${esc(unit.title)}</strong></div>
    <section class="card stack"><small>Câu ${index+1} / ${unit.questions.length}</small>
    ${q.id==='reading'?`<p lang="en">${esc(unit.reading)}</p>`:''}<h2>${esc(q.prompt)}</h2>
    ${q.options.map((o,i)=>`<button class="option" aria-pressed="${answers[q.id]===i}" data-do="choice:${i}"><b>${String.fromCharCode(65+i)}</b>${esc(o)}</button>`).join('')}
    <div class="row">${index?btn('← Câu trước','prev'):'<span></span>'}<button class="primary" data-do="next" ${answers[q.id]===undefined?'disabled':''}>${last?'Nộp bài':'Câu tiếp theo →'}</button></div></section>`);
}
async function submitQuiz() {
  const result = await api('submit',{unitId:unit.id,answers});
  state = await api('state');
  const next = state.units.find(u=>u.term===term&&!state.completed.includes(u.id));
  render(`<section class="card stack"><small>${esc(unit.title)}</small><h1>${result.correct}/${result.total} câu đúng</h1>
    <p>${result.passed ? next?'Em có thể học tiếp '+esc(next.title)+'!':'Em đã hoàn thành học kỳ này!' : 'Xem lại gợi ý rồi thử lại nhé.'}</p>
    ${result.feedback.map(f=>`<div class="item"><b>${f.correct?'Đúng':'Cần ôn'} · ${esc(unit.questions.find(q=>q.id===f.id)?.prompt)}</b><p>${esc(f.explanation)}</p></div>`).join('')}
    <div class="actions">${btn('Chọn chương','home')}${btn('Làm lại','quiz')}${result.passed&&next?btn('Chương tiếp theo →','unit:'+next.id,'primary'):''}</div></section>`);
}
async function action(command) {
  const [op,arg] = command.split(':');
  switch (op) {
    case 'account': return accountForm();
    case 'logout': await api('logout',{}); return login();
    case 'term': term=Number(arg); return render(student());
    case 'unit': unit=state.units.find(u=>u.id===Number(arg)); return lesson();
    case 'lesson': return lesson();
    case 'quiz': index=0; answers={}; return question();
    case 'choice':
      answers[unit.questions[index].id]=Number(arg);
      document.querySelectorAll('.option').forEach((el,i)=>el.setAttribute('aria-pressed',i===Number(arg)));
      $('[data-do="next"]').disabled=false;
      return;
    case 'prev': index--; return question();
    case 'next': if (index+1===unit.questions.length) return submitQuiz(); index++; return question();
    case 'listen': case 'slow': {
      if (!window.speechSynthesis) return notice('Trình duyệt chưa hỗ trợ đọc thành tiếng.');
      const voice = new SpeechSynthesisUtterance(unit.reading);
      voice.lang='en-US'; voice.rate=op==='slow'?0.68:0.95;
      voice.onerror=e=>{if (!['interrupted','canceled'].includes(e.error)) notice('Không phát được giọng đọc tiếng Anh.');};
      speechSynthesis.cancel(); speechSynthesis.speak(voice); return;
    }
    case 'stop': return window.speechSynthesis?.cancel();
    case 'skill':
      skill=arg;
      document.querySelectorAll('[data-skill-panel]').forEach(p=>p.hidden=p.dataset.skillPanel!==arg);
      document.querySelectorAll('[role="tab"]').forEach(t=>t.setAttribute('aria-selected',t.dataset.do==='skill:'+arg));
      return;
    case 'record': {
      if (recorder?.state==='recording') return;
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return notice('Trình duyệt chưa hỗ trợ ghi âm.');
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({audio:true}); }
      catch { return notice('Chưa được cấp quyền micro. Em vẫn có thể xem video và đọc to theo mẫu.'); }
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = e=>chunks.push(e.data);
      recorder.onstop = ()=>{
        stream.getTracks().forEach(track=>track.stop());
        const audio = $('#recording');
        if (!audio) return;
        if (audio.src) URL.revokeObjectURL(audio.src);
        audio.src = URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));
        audio.hidden = false;
      };
      recorder.start();
      return notice('Đang ghi âm… Bấm “Dừng ghi” khi đọc xong.');
    }
    case 'stoprec': if (recorder?.state==='recording') recorder.stop(); return;
    case 'video': {
      const v=state.videos.find(v=>v.id===Number(arg));
      await api('videos/visibility',{id:v.id,visible:!v.visible}); break;
    }
    case 'link': await api('link',{active:!state.linked}); break;
    case 'publish': await api('content/publish',{id:Number(arg)}); notice('Đã phát hành học liệu.'); break;
    case 'user': {
      const u=state.users.find(u=>String(u.id)===arg);
      await api('user',{id:u.id,active:!u.active}); break;
    }
  }
  await home();
}
async function run(task) {
  if (busy) return;
  busy=true;
  try { await task(); }
  catch(e) {
    if (e.message) notice(e instanceof TypeError?'Chưa kết nối được máy chủ. Hãy thử lại.':e.message);
    if (!state && !$('#login')) login();
  } finally { busy=false; }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');
  if (b) run(()=>action(b.dataset.do));
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.target, fields=Object.fromEntries(new FormData(form));
  run(async ()=>{
    if (form.id==='account') {
      const result=await api('account',fields);
      if (result.reauthenticate) { login(); notice('Đã đổi mật khẩu. Hãy đăng nhập bằng mật khẩu mới.'); }
      else { await home(); notice('Đã lưu tên hiển thị.'); }
      return;
    }
    if (form.id==='glossary') {
      const {entries}=await api('glossary?q='+encodeURIComponent(fields.q.trim()));
      $('#glossary-results').innerHTML=entries.length ? entries.map(entry=>`<div class="item">
        <strong lang="en">${esc(entry.word)}</strong><p>${esc(entry.meaning)}</p>
        <small>${entry.unitIds.map(title).join(' · ')}</small></div>`).join('') : '<p>Không tìm thấy từ phù hợp.</p>';
      return;
    }
    if (form.id==='content-single') {
      await api('content/import',{items:[{...fields,unitId:Number(fields.unitId)}]});
      await home(); notice('Đã nhập bản nháp. Hãy xem nội dung trước khi phát hành.'); return;
    }
    if (form.id==='content-file') {
      const file=form.elements.file.files[0];
      if (!file || file.size>=200000) throw new Error('Hãy chọn tệp JSON nhỏ hơn 200 KB.');
      let payload;
      try { payload=JSON.parse(await file.text()); } catch { throw new Error('Tệp JSON chưa đúng cấu trúc.'); }
      await api('content/import',payload);
      await home(); notice('Đã nhập bản nháp từ tệp.'); return;
    }
    if (form.id==='video-add') {
      await api('videos/add',{unitId:Number(fields.unitId),skill:fields.skill,title:fields.title,url:fields.url.trim()});
      await home(); notice('Đã thêm video.'); return;
    }
    if (form.id==='journal') {
      const payload={...fields,unitId:unit.id,nowICan:form.elements.nowICan.checked};
      await api('journal',payload);
      state=await api('state');
      form.querySelector('output').textContent='Đã lưu sổ học tập.';
      notice('Đã lưu sổ học tập cho chương này.');
      return;
    }
    if (form.hasAttribute('data-exercise')) {
      const output=form.querySelector('output');
      output.textContent='';
      const result=await api('exercise',{id:form.dataset.exercise,answer:fields.answer.trim()});
      state=await api('state');
      output.textContent=(result.correct?'Đúng rồi! ':'Thử lại nhé. ')+result.explanation;
      return;
    }
    if (form.hasAttribute('data-practice')) {
      const exercise=state.practice.filter(p=>p.unitId===unit.id)[Number(form.dataset.practice)];
      const result=await api('practice',{id:exercise.id,choice:Number(fields.choice)});
      state=await api('state');
      form.querySelector('output').textContent=(result.correct?'Đúng rồi! ':'Thử lại nhé. ')+result.explanation;
      return;
    }
    if (form.id==='tutor') {
      $('#hint').textContent='Đang tìm gợi ý…';
      try { $('#hint').textContent=(await api('tutor',{unitId:unit.id,message:fields.message})).hint; }
      catch(error) { if ($('#hint')) $('#hint').textContent='Chưa nhận được gợi ý.'; throw error; }
      return;
    }
    if (form.id==='login') await api('login',fields);
    if (form.id==='assign') await api('assign',{unitId:Number(fields.unitId)});
    await home();
  });
});
run(home);
