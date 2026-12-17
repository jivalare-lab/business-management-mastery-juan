const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),ctx={};vm.createContext(ctx);vm.runInContext(read('content.js')+';this.c=COURSE;',ctx);const c=ctx.c;
assert.equal(c.lessons.length,6);assert.equal(c.cards.length,42);assert.equal(c.quiz.length,24);assert.equal(c.cases.length,4);assert.equal(c.mocks.length,2);
for(const[q,options,answer,explanation]of c.quiz){assert(q&&explanation);assert.equal(options.length,4);assert(Number.isInteger(answer)&&answer>=0&&answer<4);assert.equal(new Set(options).size,4);}
assert.equal(new Set(c.cards.map(([q])=>q)).size,c.cards.length);for(const m of c.mocks){assert.equal(m.questions.length,6);const points=m.questions.reduce((sum,[q])=>sum+Number(q.match(/\[(\d+)\]/)[1]),0);assert.equal(points,30);}
const html=read('index.html'),single=read('Estudiar.html');const expected=html.replace('<script src="content.js"></script>',()=>'<script>'+read('content.js')+'</script>').replace('<script src="app.js"></script>',()=>'<script>'+read('app.js')+'</script>');assert.equal(single,expected,'Regenerate with node build.cjs');assert(!/<script[^>]*src=/.test(single));assert(!/(?:fetch\s*\(|XMLHttpRequest|sendBeacon\s*\()/.test(read('app.js')));
for(const f of ['content.js','app.js','Estudiar.html','Guia-completa-imprimible.html','README.md'])assert(!/1a2846e7d8da15a8|notaria054@gmail|isaacvalarezo30@gmail/.test(read(f)),f+' contains private email details');
assert(read('Guia-completa-imprimible.html').includes('Simulacro B'));
console.log('PASS: 6 lessons, 42 unique cards, 24 valid quiz items, 4 cases, two 30-point mocks, synchronized offline HTML and no private email identifiers.');
