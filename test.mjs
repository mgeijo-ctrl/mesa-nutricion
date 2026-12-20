import {db,lookupFood} from './catalog.js'
import assert from 'node:assert/strict'
for(let s of ['durazno con almíbar','duraznos en almibar','almibar duraznos escurridos','durazno fresco']){let r=lookupFood(db,s);console.log(s,r.slice(0,2).map(x=>x.name));assert(r.length)}
assert(lookupFood(db,'duraznos con almíbar').some(x=>x.id===9370))
