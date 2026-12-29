import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { showcaseCopy, showcaseImages } from '../constants/translations/showcase.ts';

const locales = ['ko','en','ja','zh-TW'];
const products = ['daoxin','memoflow','gravity-time'];
test('84 localized portrait assets and six chapter descriptions match', () => {
  const seen = new Set();
  for (const locale of locales) for (const product of products) {
    const copy = showcaseCopy[locale][product];
    const images = showcaseImages(product,locale);
    assert.equal(copy.features.length,product==='gravity-time'?9:6);
    assert.equal(copy.facts.length,4);
    assert.equal(images.length,copy.features.length);
    for (const [i, url] of images.entries()) {
      assert.ok(url.startsWith('/images/products/'+product+'/'));
      assert.ok(url.includes('/'+locale+'/'));
      assert.ok(copy.features[i][0] && copy.features[i][1]);
      assert.ok(!seen.has(url));
      seen.add(url);
      const file = readFileSync(new URL('../public'+url,import.meta.url));
      assert.equal(file.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
      assert.equal(file.readUInt32BE(16),1080);
      assert.equal(file.readUInt32BE(20),1920);
      assert.equal(file[25],2); // RGB
      assert.ok(file.length<1024*1024);
    }
  }
  assert.equal(seen.size,84);
});
test('information distinguishes source versions and uses actual user-controlled data', () => {
  for (const locale of locales) {
    const dao = showcaseCopy[locale].daoxin;
    const memo = showcaseCopy[locale].memoflow;
    const gravity = showcaseCopy[locale]['gravity-time'];
    assert.equal(gravity.facts.at(-1)[1],'1.1.0 (build 14)');
    assert.ok(gravity.note.includes('Google Play'));
    assert.equal(dao.facts.at(-1)[1],'2.2.1');
    assert.equal(memo.facts.at(-1)[1],'2.0.8');
    assert.ok(dao.note.includes('Google Play'));
    assert.ok(memo.note.includes('Google Drive'));
    assert.ok(memo.facts[2][1].includes('IndexedDB'));
  }
});