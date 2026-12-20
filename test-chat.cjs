// Run with node test-shake.cjs after installing jsdom for testing.
const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://example.org/mesa-nutricion/',runScripts:'dangerously'}).window
w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false}
w.eval(fs.readFileSync('mesa.js','utf8'))
;(async()=>{
await w.go(w.today(),0,true);w.openChat()
const $=id=>w.document.getElementById(id),read=()=>JSON.parse(w.localStorage.getItem('mesa-local-v2')||'[]')
async function send(s){$('utterance').value=s;w.talk();await new Promise(r=>setImmediate(r));console.log(s,read().length,$('chatlog').lastChild.textContent.slice(0,200))}
await send('Comí 3 empanadas de carne y cada una pesaba 52 g')
assert.equal(read().length,0)
assert($('chatlog').textContent.includes('156 g'))
await send('almuerzo')
assert.equal(read().length,1)
assert.equal(read()[0].q,156)
assert.equal(read()[0].m,1)
await send('deshacer')
await send('cené tres empanadas de carne de 52 gramos cada una')
assert.equal(read()[0].q,156)
await send('deshacer')
await send('merendé dos bananas de 90g cada una y 2 huevos')
assert.equal(read()[0].q,180)
assert.equal(read()[1].q,100)
await send('deshacer')
await send('almorcé 3 empanadas de carne que pesaban 156 g en total')
assert.equal(read()[0].q,156)
w.close()})()
