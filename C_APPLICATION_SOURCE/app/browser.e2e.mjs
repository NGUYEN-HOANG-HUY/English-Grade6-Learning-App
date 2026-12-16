// Run with Playwright installed locally or available via NODE_PATH.
import { createRequire } from 'node:module';
import { once } from 'node:events';
import assert from 'node:assert/strict';
import { createApp } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const {server,passwords} = createApp();
server.listen(0,'127.0.0.1');
await once(server,'listening');
let browser;
try {
  browser = await chromium.launch({channel:'chrome',headless:true});
  const page = await browser.newPage({viewport:{width:390,height:844}});
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  const action = key=>page.locator((key.startsWith('unit:')?'.chapter':'')+'[data-do="'+key+'"]');
  const login = async role=>{
    await page.selectOption('[name=username]',role);
    await page.fill('[name=password]',passwords[role]);
    await page.click('#login button');
    await action('logout').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  };
  await page.goto('http://127.0.0.1:'+server.address().port);
  await login('student');
  await page.fill('#glossary input','dong phuc');
  await page.click('#glossary button');
  await page.locator('#glossary-results').getByText('uniform',{exact:true}).waitFor();
  assert.ok(await action('unit:2').isDisabled());
  await action('term:2').click();
  assert.ok(await action('unit:9').isEnabled());
  await action('term:1').click();
  await action('unit:1').click();
  const notebook = {
    writing:'My school has a library. I read there.',
    communication:'A: Where are you?\nB: At school.',
    project:'Our class <b>poster</b>',
  };
  for (const [field,value] of Object.entries(notebook)) {
    await page.fill('#journal [name='+field+']',value);
  }
  await page.check('#journal [name=nowICan]');
  await page.click('#journal button');
  await page.getByText('Đã lưu sổ học tập.',{exact:true}).waitFor();
  await page.reload();
  await action('unit:1').click();
  for (const [field,value] of Object.entries(notebook)) {
    assert.equal(await page.inputValue('#journal [name='+field+']'),value);
  }
  assert.ok(await page.isChecked('#journal [name=nowICan]'));
  const fill=page.locator('form[data-exercise]').filter({hasText:'Điền từ'}).first();
  await fill.locator('input').fill('school');
  await fill.locator('button').click();
  await fill.locator('output').filter({hasText:'Thử lại nhé.'}).waitFor();
  await fill.locator('input').fill('goes');
  await fill.locator('button').click();
  await fill.locator('output').filter({hasText:'Đúng rồi!'}).waitFor();
  const multi=page.locator('form[data-exercise="multi"]');
  assert.equal(await multi.locator('ol li').count(),4);
  await multi.locator('input').fill('1|3');
  await multi.locator('button').click();
  await multi.locator('output').filter({hasText:'Đúng rồi!'}).waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await action('quiz').click();
  for (const choice of [1,2,0]) {
    assert.ok(await action('next').isDisabled());
    await action('choice:'+choice).click();
    await action('next').click();
  }
  await page.getByText('3/3 câu đúng').waitFor();
  await action('home').click();
  await page.locator('.practice-log').getByText('fill',{exact:false}).first().waitFor({state:'attached'});
  assert.equal(await page.locator('.practice-log .item').count(),3);
  await page.reload();
  await page.locator('.practice-log .item').first().waitFor({state:'attached'});
  assert.equal(await page.locator('.practice-log .item').count(),3);
  await action('unit:2').waitFor();
  assert.ok(await action('unit:2').isEnabled());
  for (const role of ['parent','teacher','admin']) {
    await action('logout').click();
    await login(role);
    if (role!=='admin') await page.getByText('Đã hoàn thành 1/16 chương').waitFor();
    if (role==='teacher') {
      assert.equal(await page.locator('.practice-log .item').count(),3);
      await page.locator('details.card summary').first().click();
      await page.locator('details.item summary').first().click();
      await page.getByText(notebook.writing).waitFor();
      await page.getByText(notebook.project).waitFor();
      await page.selectOption('#video-add [name=skill]','speaking');
      await page.fill('#video-add [name=title]','Speaking model Unit 1');
      await page.fill('#video-add [name=url]','https://youtu.be/dQw4w9WgXcQ');
      await page.click('#video-add button');
      await page.getByText('Đã thêm video.',{exact:true}).waitFor();
      await page.locator('.item').filter({hasText:'Speaking model Unit 1'}).waitFor();
    } else {
      assert.equal(await page.locator('.practice-log').count(),0);
      assert.equal(await page.getByText(notebook.writing).count(),0);
    }
  }
  const resource={stable_key:'school_extra',unitId:1,title:'Original extra reading',text:'A student sees <script>plain text</script> in a book.',source:'Test authors'};
  for (const key of ['stable_key','title','text','source']) {
    await page.fill('#content-single [name='+key+']',resource[key]);
  }
  await page.click('#content-single button');
  const draft=page.locator('[data-draft]').filter({hasText:resource.title});
  await draft.locator('summary').click();
  await draft.getByText(resource.text,{exact:true}).waitFor();
  await draft.locator('button').click();
  await page.getByText('1 học liệu đã phát hành.',{exact:false}).waitFor();
  await page.getByText('Nhập nhiều học liệu từ JSON',{exact:true}).click();
  await page.setInputFiles('#content-file [name=file]',{name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{')});
  await page.click('#content-file button');
  await page.getByText('Tệp JSON chưa đúng cấu trúc.',{exact:true}).waitFor();
  const imported={...resource,stable_key:'school_file',title:'JSON learning resource'};
  await page.setInputFiles('#content-file [name=file]',{name:'content.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({items:[imported]}))});
  await page.click('#content-file button');
  await page.locator('[data-draft]').filter({hasText:imported.title}).waitFor();
  await action('logout').click();
  await login('student');
  await action('unit:1').click();
  await page.getByText(resource.text,{exact:true}).waitFor();
  await action('skill:speaking').click();
  const speaking=page.locator('[data-skill-panel=speaking]');
  await speaking.getByText('Speaking model Unit 1',{exact:false}).waitFor();
  assert.equal(await speaking.locator('iframe').getAttribute('src'),'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
  assert.ok(await page.locator('[data-skill-panel=listening]').isHidden());
  assert.equal(await action('skill:speaking').getAttribute('aria-selected'),'true');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await action('account').click();
  await page.fill('#account [name=name]','Minh thử nghiệm');
  await page.fill('#account [name=currentPassword]',passwords.student);
  const replacement='Demo-password-new-2026';
  await page.fill('#account [name=newPassword]',replacement);
  await page.click('#account button');
  await page.locator('#login').waitFor();
  passwords.student=replacement;
  await login('student');
  await page.getByText('Chào Minh thử nghiệm!',{exact:true}).waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log('E2E_OK mobile 390px, four roles, two terms, journal reload and teacher access, fill-in practice, quiz, unlock, progress, content publication, four-skill tabs and class video');
} finally {
  await browser?.close();
  server.close();
}
