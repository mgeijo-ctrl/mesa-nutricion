const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://example.org/mesa-nutricion/',runScripts:'dangerously'}).window
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.HTMLDialogElement.prototype.close=function(){this.open=false}
Object.assign(w,{Response,Request,Headers,TextDecoder,TextEncoder,ReadableStream})
let fixture={meal:'almuerzo',items:[{food:'empanada de carne',count:3,each:52,unit:'g'}]},calls=[]
w.fetch=async (url,options)=>{
calls.push(String(url))
if(!fixture)return new Response(JSON.stringify({error:{message:"quota",code:429}}),{status:429})
return Response.json({candidates:[{content:{role:'model',parts:[{text:JSON.stringify(fixture)}]},finishReason:'STOP'}]})}
w.eval(fs.readFileSync('mesa.js','utf8'))
;(async()=>{
const $=id=>w.document.getElementById(id),read=()=>JSON.parse(w.localStorage.getItem('mesa-local-v2')||'[]')
await w.go(w.today(),0,true);w.openChat()
$('gemText').value=JSON.stringify({projectId:'mesa-demo',apiKey:'AIza'+'x'.repeat(35),appId:'1:1234:web:abcdef'})
$('consentGem').checked=true
await w.setupGem({});console.log(calls,$('gemStatus')?.textContent)
assert(calls[0]?.includes('gemini-3.5-flash-lite'));assert.equal(read().length,0)
assert($('d').textContent.includes('Gemini respondió correctamente'))
async function send(s){$('utterance').value=s;await w.talk()}
await send('Almorcé tres empanadas');assert.equal(read()[0].q,156)
fixture={meal:'merienda',items:[{food:'whey',unit:'scoop',count:1},{food:'leche',unit:'ml',total:200,protein:{grams:52,base:1000,unit:'ml'}}]}
await send('Un batido con leche');await send('24 g')
assert.equal(read()[2].v[1],5.2)
fixture={meal:'cena',items:[{food:'guisito casero',unit:'g',total:200,estimate:[115,6,15,4,null,null,null]}]}
await send('Mi guisito');assert.equal(read().length,3);await send('sí');assert.equal(read().length,4)
fixture=null;await send('una manzana');assert.equal(read().length,4);assert($('chatlog').textContent.includes('cuota'))
console.log('Gemini SDK with simulated HTTP: OK');w.close()})().catch(err=>{console.error(err);process.exit(1)})
