// Run with node test-shake.cjs after installing jsdom for testing.
const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://example.org/mesa-nutricion/',runScripts:'dangerously'}).window
w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false}
w.eval(fs.readFileSync('mesa.js','utf8'))
;(async()=>{
await w.go(w.today(),0,true);w.openChat()
const $=id=>w.document.getElementById(id),read=()=>JSON.parse(w.localStorage.getItem('mesa-local-v2')||'[]')
async function send(s){$('utterance').value=s;w.talk();await new Promise(r=>setImmediate(r));console.log(s,read().length,$('chatlog').lastChild.textContent.slice(0,200))}
await send('Hoy tomé un scoop de shake proteico con 200ml de leche de 52g de prote por litro')
await send('merienda')
await send('24g')
assert.equal(read().length,2)
assert.equal(read()[1].q,200)
assert.equal(read()[1].v[1],5.2)
assert.equal(read()[0].v[1],2400)
assert.equal(read()[0].m,2)
await send('deshacer')
assert.equal(read().length,0)
await send('desayuné dos scoops de whey y 0,2 l de leche con 5,2 g de proteína por 100 ml')
await send('25 g de proteina')
assert.equal(read().length,2)
assert.equal(read()[0].q,2)
assert.equal(read()[1].v[1],5.2)
await send('hoy cené 1 scoop de 22 g de prote por scoop con 300 ml de leche de 52g de prote por litro')
assert.equal(read().length,4)
w.close()})()
