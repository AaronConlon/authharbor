import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './src/index.js';

const request = (path, headers) => worker.fetch(new Request('https://authharbor.i5lin.top' + path, { headers }), {});
test('old URLs preserve the destination and prefer an explicit language choice', async () => {
  const headers = { 'Accept-Language': 'fr, ja-JP;q=0.8, zh;q=0.6' };
  assert.equal((await request('/', headers)).headers.get('Location'), 'https://authharbor.i5lin.top/ja');
  const result = await request('/privacy.html?source=store', { ...headers, Cookie: 'language=zh' });
  assert.equal(result.headers.get('Location'), 'https://authharbor.i5lin.top/zh/privacy?source=store');
});
for (const code of ['zh','en','ja']) {
  for (const suffix of ['', '/privacy']) {
    test(code + suffix, async () => {
      const result = await request('/' + code + suffix, {Cookie:'language=en'});
      assert.equal(result.headers.get('Content-Language'), code);
      const html = await result.text();
      assert.ok(!html.includes('undefined'));
      for (const tag of ['header', 'footer']) {
        const section = html.split('<' + tag)[1].split('</' + tag + '>')[0];
        assert.ok(section.includes('https://x.com/intent/follow?screen_name=aaronconlondev'));
        assert.ok(section.includes('https://upa.i5lin.top/author-avatar.jpg'));
      }
      const store = 'https://chromewebstore.google.com/detail/authharbor/cjhchihjjcomclggjmhejonglcealldh?authuser=0&amp;hl=zh-CN';
      assert.equal(html.split(store).length - 1, suffix ? 1 : 3);
      for (const language of ['zh','en','ja']) assert.ok(html.includes('href="/' + language + suffix + '"'));
      assert.ok(html.includes(suffix ? 'a.favicon.im' : 'id="feedback-form"'));
    });
  }
}
