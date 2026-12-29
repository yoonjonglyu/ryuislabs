import {test} from 'node:test';
import assert from 'node:assert/strict';
import {OPEN_PROJECTS,OPEN_COPY,getOpenSourceProjects} from '../constants/opensource.ts';

test('only the verified public repository set is exposed, not private projects',()=>{
 assert.deepEqual(OPEN_PROJECTS.map(p=>p.repo),['brain','asharyu-design-public','gamecore','isa-auth','util-helper','custom-swipe','react-tomato-talk','onlyone']);
 assert.equal(OPEN_PROJECTS.filter(p=>p.install).length,7);
 assert.deepEqual(OPEN_PROJECTS.filter(p=>p.identity==='Ryuis').map(p=>p.key),['brain','asharyu','gamecore']);
 assert.deepEqual(OPEN_PROJECTS.filter(p=>p.identity==='ISA').map(p=>p.key),['auth','util','swipe','tomato','onlyone']);
 const proposal=OPEN_PROJECTS.find(p=>p.key==='onlyone');
 assert.equal(proposal.concept,true);
 assert.equal(proposal.install,undefined);
 assert.equal(proposal.npm,undefined);
 for(const p of OPEN_PROJECTS.filter(p=>!p.concept)){
   assert.ok(p.install.includes(p.npm+'@'));
   assert.ok(p.license);
   assert.ok(p.example);
 }
});
test('four locale presentations agree on repo, packages and launch state',()=>{
 const locales=['ko','en','ja','zh-TW'];
 for(const loc of locales){
   const c=OPEN_COPY[loc];assert.equal(Object.keys(c.items).length,OPEN_PROJECTS.length);
   assert.equal(c.stages.length,4);
   for(const p of getOpenSourceProjects(loc)){
    assert.ok(p.tagline&&p.description);
    assert.ok(p.repoUrl.startsWith('https://github.com/yoonjonglyu/'));
    if(p.npm)assert.equal(p.npmUrl,'https://www.npmjs.com/package/'+p.npm);
    if(p.demo)assert.ok(p.demo.startsWith('https://'));
   }
 }
 assert.match(OPEN_PROJECTS.find(p=>p.key==='brain').install,/2\.1\.1/);
 assert.match(OPEN_PROJECTS.find(p=>p.key==='asharyu').install,/token@2\.1\.3.*web@1\.1\.0.*react@1\.1\.0/);
});
test('Brain chronicle is linked only from Brain in every locale',()=>{
 for(const loc of ['ko','en','ja','zh-TW']){
  const projects=getOpenSourceProjects(loc);
  assert.equal(projects.filter(p=>p.chronicle).length,1);
  assert.equal(projects.find(p=>p.key==='brain').chronicle,'https://docs.google.com/document/d/1wH_1kSzZsLJmFrszp4RmrccIWiiH4p_7/edit');
  assert.ok(OPEN_COPY[loc].chronicle);
 }
});