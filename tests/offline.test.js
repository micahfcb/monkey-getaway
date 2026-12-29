import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const source=readFileSync(new URL('../scripts/offline.js',import.meta.url),'utf8')
const scope='https://example.test/game/'
function device(){
  const handlers={}, entries=new Map(), removed=[]
  let online=true
  runInNewContext(source,{
    self:{registration:{scope},clients:{claim(){}},addEventListener:(event,fn)=>{handlers[event]=fn}},
    caches:{
      keys:()=>['other','getaway:'+scope+'old','getaway:'+scope+'123'],
      delete:key=>removed.push(key),
      open:async()=>({match:key=>entries.get(key),put:(key,response)=>entries.set(key,response)})
    },
    URL,BUILD:'123',VERSION:'456',FILES:['index.html','ui/patch/dino-0.webp','assets/start.js'],
    fetch:async url=>{if(!online)throw Error('offline');return {ok:true,url:typeof url==='string'?url:url.url}}
  })
  function phase(name){let done;handlers[name]({waitUntil:p=>{done=p}});return done}
  function read(path,mode='same-origin'){
    let result
    handlers.fetch({request:{url:scope+path,method:'GET',mode,headers:new Headers()},respondWith:p=>{result=p}})
    return result
  }
  return {phase,read,removed,disconnect(){online=false}}
}
test('offline startup accepts a versioned launch link and preserves other games',async()=>{
  const d=device()
  await d.phase('install')
  await d.phase('activate')
  assert.deepEqual(d.removed,['getaway:'+scope+'old'])
  assert.equal((await d.read('?v=next','navigate')).url,scope+'?v=next')
  d.disconnect()
  assert.equal((await d.read('?v=123','navigate')).url,scope+'index.html')
  assert.equal((await d.read('ui/patch/dino-0.webp?v=456')).url,scope+'ui/patch/dino-0.webp')
  assert.equal((await d.read('assets/start.js')).url,scope+'assets/start.js')
  assert.equal(d.read('not-a-game-file'),undefined)
})
test('interrupted installation leaves the previous release in place',async()=>{
  const d=device()
  d.disconnect()
  await assert.rejects(d.phase('install'),/offline/)
  assert.deepEqual(d.removed,[])
})
