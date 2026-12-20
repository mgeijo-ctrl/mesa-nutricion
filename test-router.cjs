// Run with node test-shake.cjs after installing jsdom for testing.
const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://example.org/mesa-nutricion/',runScripts:'dangerously'}).window
w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false}
const sessionKey='mesa.openrouter.pkce'
w.history.replaceState({},'', '?code=temporary')
w.sessionStorage.setItem(sessionKey,JSON.stringify({verifier:'test',ts:Date.now()}))
let calls=[],rateLimited=false
w.fetch=async(url,opts)=>{
calls.push(url)
if(url.endsWith('/auth/keys'))return {ok:true,json:async()=>({key:'test-temporary'})}
assert.equal(url,'https://openrouter.ai/api/v1/chat/completions')
let body=JSON.parse(opts.body)
assert.equal(body.model,'openrouter/free')
if(rateLimited)return {ok:false,status:429}
const data={meal:'cena',items:[{food:'empanada de carne',count:3,each:52,total:null,unit:'g'}]}
return {ok:true,json:async()=>({choices:[{message:{content:JSON.stringify(data)}}]})}
}
w.eval(fs.readFileSync('mesa.js','utf8'))
;(async()=>{
await new Promise(r=>setImmediate(r))
const $=id=>w.document.getElementById(id),read=()=>JSON.parse(w.localStorage.getItem('mesa-local-v2')||'[]')
assert($('d').textContent.includes('IA gratuita activa'))
assert(!w.location.search)
assert(!w.sessionStorage.getItem(sessionKey))
$('utterance').value='Para la cena me bajé tres empanaditas de carne que en la balanza dieron 52 gramos por pieza'
await w.talk()
assert.equal(calls.length,2)
assert.equal(read()[0].q,156)
assert.equal(read()[0].m,3)
assert(!JSON.stringify(w.localStorage).includes('test-temporary'))
rateLimited=true
$('utterance').value='merendé algo desconocido'
await w.talk()
assert.equal(read().length,1)
assert($('chatlog').textContent.includes('límite gratuito'))
assert.equal(calls.length,3)
console.log('OAuth and free routing (mock): OK')
w.close()})()
