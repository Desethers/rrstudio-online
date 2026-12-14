import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import guides from '../content/articles/guides.fr.mjs';

const read = file => readFileSync(file,'utf8');
for (const guide of guides) test(guide.slug, () => {
  const html = read('.'+guide.path+'index.html');
  const url = 'https://www.rrstudio.online'+guide.path;
  assert.ok(html.includes('rel="canonical" href="'+url+'"'));
  assert.equal(read('public/sitemap.xml').split('<loc>'+url+'</loc>').length,2);
  assert.ok(read('fr/chatgpt-galerie-art/index.html').includes(guide.path));
  assert.ok(read('fr/guides/index.html').includes('href="'+guide.path+'"'));
  assert.ok(existsSync('public'+guide.cover));
  assert.equal(html.match(/<h1>/g)?.length,1);
  assert.doesNotMatch(html,/undefined|og-chatgpt|sources OpenAI/);
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) JSON.parse(json);
  for(const [,link] of html.matchAll(/<a [^>]*href="(\/[^"?#]*\/|#chapitre-\d+)"/g)){
    assert.ok(link.startsWith('#')?html.includes('id="'+link.slice(1)+'"'):existsSync('.'+link+'index.html'),link);
  }
});
