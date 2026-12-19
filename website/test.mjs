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
      for (const language of ['zh','en','ja']) assert.ok(html.includes('href="/' + language + suffix + '"'));
      assert.ok(html.includes(suffix ? 'a.favicon.im' : 'id="feedback-form"'));
    });
  }
}
