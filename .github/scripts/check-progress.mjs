// The preview must work with no storage access. Only the explicit import may write.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {gzipSync} from 'node:zlib'

export async function checkProgress(library){
  const blocked={getItem(){throw Error("Storage unavailable")},setItem(){throw Error("Storage unavailable")}}
  const memory=vm.createContext({localStorage:blocked})
  vm.runInContext(fs.readFileSync(new URL('../../app/ui.js',import.meta.url),'utf8'),memory)
  memory.notify=()=>{}
  memory.persist('one',{marked:['s0']})
  memory.persist('two',{done:[0]})
  assert.deepEqual(Array.from(memory.loadLocal('one',{}).marked),['s0'])
  assert.deepEqual(Array.from(memory.loadLocal('two',{}).done),[0])
  const file=new URL('../../app/progress-links.js',import.meta.url)
  const location={hash:'',href:'https://example.org/korean/'}
  const emptyDialog={open:false,close(){this.open=false}}
  const listeners={}
  let message=''
  const context=vm.createContext({
    library,vocabulary:{words:new Set(["도서관"])},location,URL,atob,Blob,ReadableStream,DecompressionStream,TextDecoder,
    escapeHTML:String,lessonTranslation:String,
    document:{addEventListener(type,listener){listeners[type]=listener}},$:()=>emptyDialog,btn:()=>"",
    modal(){emptyDialog.open=true},notify(text){message=text},
    history:{replaceState(_state,_title,url){location.href=url.href;location.hash=url.hash}}
  })
  vm.runInContext(fs.readFileSync(new URL('../../vocabulary/review.js',import.meta.url),'utf8'),context)
  vm.runInContext(fs.readFileSync(file,'utf8'),context)
  const {id,version}=library[0]
  const row=[id,version,0,[0],['w0','v:도서관'],null,{},null]
  const plain=json=>'#saemi-progress=1.'+Buffer.from(JSON.stringify(json)).toString('base64url')
  const gzip=text=>'#saemi-progress=2.'+gzipSync(text).toString('base64url')
  for(const fragment of [plain([id,[row]]),gzip(JSON.stringify([id,[row]])),plain([id,[row],[["도서관",1,20000]]])]){
    await context.previewProgress(fragment.replace("#saemi-progress=","#haru-progress="))
    assert.ok(emptyDialog.open)
    emptyDialog.close()
    await context.previewProgress(fragment)
    assert.ok(emptyDialog.open)
    emptyDialog.close()
    context.importProgress()
  }
  for(const event of ['cancel','close']){
    location.hash=plain([id,[row]])
    location.href='https://example.org/korean/'+location.hash
    await context.previewProgress()
    listeners[event]({target:{id:'dialog',open:event==='cancel'}})
    assert.equal(location.hash,'')
    assert.equal(vm.runInContext('pendingProgress',context),null)
    emptyDialog.close()
  }
  for(const fragment of [plain([id,[row,row]]),plain([id,[[...row,'extra']]]),
    plain([id,[],[["도서관",21,20000]]]),plain([id,[],[["unknown",1,20000]]]),
    plain([id,[[id,version,0,[],['w0','w0'],null,{},null]]]),
    gzip(' '.repeat(100001)), '#saemi-progress=2.invalid']){
    location.hash=fragment
    location.href='https://example.org/korean/'+fragment
    message=''
    await context.previewProgress()
    assert.equal(emptyDialog.open,false)
    assert.equal(location.href,'https://example.org/korean/')
    assert.match(message,/Nothing was imported/)
  }
  console.log('Checked progress preview, dismissal and invalid snapshot fallback')
}
