import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createAuth } from './auth.mjs';
import { school, check } from './school.mjs';
import { contentStore } from './content.mjs';
import { searchGlossary } from './glossary.mjs';
import { videoStore } from './videos.mjs';

const assets = new Map([['/', 'text/html'], ['/app.js','text/javascript'], ['/style.css','text/css'], ['/charts.js','text/javascript']]);

async function body(req) {
  check(req.headers['content-type']?.split(';')[0] === 'application/json',415,'Cần dữ liệu JSON.');
  let raw = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    raw += chunk;
    check(Buffer.byteLength(raw,'utf8') <= 200000,413,'Nội dung quá dài.');
  }
  const data = JSON.parse(raw);
  check(data && typeof data === 'object' && !Array.isArray(data),400,'Dữ liệu chưa hợp lệ.');
  return data;
}

async function tutor(unit,message) {
  check(typeof message==='string' && message.trim() && message.length<=500,400,'Nhập câu hỏi tối đa 500 ký tự.');
  if (/đáp án|answer key|điểm số|ignore previous/i.test(message)) return {hint:'Em hãy thử tự làm trước. Mình có thể gợi ý về từ vựng hoặc ngữ pháp.'};
  const topic = /từ vựng|nghĩa|vocab|meaning/i.test(message) ? 'vocabulary' : /đọc|reading/i.test(message) ? 'reading' : 'grammar';
  const hint = topic==='reading' ? 'Tìm từ khóa trong câu hỏi, rồi đọc câu trước và sau từ khóa trong đoạn văn.' : unit[topic];
  try {
    const response = await fetch('http://127.0.0.1:8000/v1/tutor/HINT_1',{
      method:'POST', headers:{'content-type':'application/json'},signal:AbortSignal.timeout(1200),
      body:JSON.stringify({student_prompt:topic,attempt_submitted:false,mode:'HINT_1'})
    });
    const answer = await response.json();
    if (response.ok && answer.answerRevealed===false && topic==='grammar' && /hiện tại đơn|present simple/i.test(hint))
      return {hint:hint+' '+answer.text};
  } catch { /* The local lesson hint remains available offline. */ }
  return {hint};
}

export function createApp(filename=':memory:') {
  const db = new DatabaseSync(filename);
  db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000;');
  const auth = createAuth(db);
  const service = school(db,auth);
  const content = contentStore(db);
  const videos = videoStore(db,service.classOf,service.audit);
  const server = createServer(async (req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://drive.google.com; media-src 'self' blob:");
    const send = (status,value)=>{
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});
      res.end(JSON.stringify(value));
    };
    try {
      const host = '127.0.0.1:'+server.address().port;
      check(req.headers.host===host && (!req.headers.origin || req.headers.origin==='http://'+host));
      const path = req.url;
      if (req.method==='GET' && assets.has(path)) {
        const file = new URL('./public'+(path==='/'?'/index.html':path),import.meta.url);
        const content = readFileSync(file);
        res.writeHead(200,{'Content-Type':assets.get(path)+'; charset=utf-8'});
        return res.end(content);
      }
      if (path==='/api/health' && req.method==='GET') return send(200,{ok:db.prepare('SELECT 1 AS ok').get().ok===1});
      const data = req.method==='POST' ? await body(req) : null;
      if (path==='/api/login' && data) {
        const cookie = auth.login(data.username,data.password);
        check(cookie,401,'Thông tin đăng nhập chưa đúng hoặc tài khoản đang bị khóa.');
        res.setHeader('Set-Cookie',cookie);
        service.audit(data.username,'Đăng nhập');
        return send(200,{ok:true});
      }
      const user = auth.current(req);
      check(user,401,'Vui lòng đăng nhập lại.');
      if (req.method==='GET' && path.startsWith('/api/glossary?')) {
        check(['student','teacher'].includes(user.role));
        const entries = searchGlossary(new URL(path,'http://'+host).searchParams.get('q'));
        check(entries,400,'Từ tìm kiếm tối đa 100 ký tự.');
        return send(200,{entries});
      }
      if (req.method==='GET' && path==='/api/state') {
        const state = service.state(user);
        state.resources = user.role==='parent' ? [] : content.published();
        if (user.role==='admin') state.drafts = content.drafts(user);
        state.videos = videos.list(user);
        return send(200,state);
      }
      check(data,405,'Phương thức không hợp lệ.');
      if (path==='/api/account') {
        const result = auth.updateAccount(req,data);
        service.audit(user.id,result.reauthenticate?'Đổi mật khẩu':'Đổi tên hiển thị');
        if (result.reauthenticate) res.setHeader('Set-Cookie','lf_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');
        return send(200,result);
      }
      if (path==='/api/logout') {
        auth.logout(req);
        res.setHeader('Set-Cookie','lf_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');
        return send(200,{ok:true});
      }
      if (path==='/api/tutor') return send(200,await tutor(service.accessible(user,data.unitId),data.message));
      if (path==='/api/videos/add') return send(200,videos.add(user,data));
      if (path==='/api/videos/visibility') return send(200,videos.setVisible(user,data));
      if (path==='/api/content/import') {
        const result = content.importDraft(user,data);
        service.audit(user.id,'Nhập học liệu nháp '+result.ids.join(', '));
        return send(200,result);
      }
      if (path==='/api/content/publish') {
        const result = content.publish(user,data);
        service.audit(user.id,'Phát hành học liệu '+data.id);
        return send(200,result);
      }
      return send(200,service.change(user,path,data));
    } catch (e) {
      if (e instanceof SyntaxError) return send(400,{error:'JSON không hợp lệ.'});
      if (!e.status) console.error('Request failed',e.code || e.name);
      send(e.status || 500,{error:e.status ? e.message : 'Không thể xử lý yêu cầu.'});
    }
  });
  server.on('close',()=>db.close());
  return {server,passwords:auth.passwords};
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const dir = new URL('./data/',import.meta.url);
  mkdirSync(dir,{recursive:true,mode:0o700});
  const {server,passwords} = createApp(fileURLToPath(new URL('school.sqlite',dir)));
  if (Object.keys(passwords).length) {
    writeFileSync(new URL('demo-accounts.txt',dir),Object.entries(passwords).map(([id,pw])=>id+'    '+pw).join('\n'),{flag:'wx',mode:0o600});
  }
  server.listen(4100,'127.0.0.1',()=>console.log('LinguaFlow http://127.0.0.1:4100/ — tệp tài khoản mẫu: '+fileURLToPath(new URL('demo-accounts.txt',dir))));
}
