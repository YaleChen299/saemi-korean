// A versioned snapshot. Store answer indices and reconstruct answer text from the lesson.
const progressMarker="#saemi-progress="
const legacyMarker="#haru-progress="
const isProgressHash=hash=>hash.startsWith(progressMarker)||hash.startsWith(legacyMarker)
const progressPrefix=progressMarker+"1."
const compressedPrefix=progressMarker+"2."
const maxProgressSize=100000
let pendingProgress=null
let previewRequest=0

function progressSnapshot(){
  const rows=[]
  for(const item of library){
    const saved=loadLocal(item.id+"-v"+item.version,item===lesson?state:null)
    if(!saved)continue
    const q=saved.quiz
    const quiz=q?[q.ids.length===item.quiz.flatMap(g=>g.items).length&&q.ids.every((id,i)=>id===i)?null:q.ids,
      q.index,q.finished,q.results.every(r=>r.ok)?q.results.length:q.results.map(r=>r.ok?true:r.picked)]:null
    if(saved.section||saved.done.length||saved.marked.length||quiz||saved.best!=null||Object.keys(saved.criteria||{}).length){
      rows.push([item.id,item.version,saved.section,saved.done,canonicalMarks(saved.marked,item),saved.best, saved.criteria||{},quiz])
    }
  }
  const review=wordReview.snapshot()
  return review.length?[lesson.id,rows,review]:[lesson.id,rows]
}
function encodeProgressBytes(bytes){
  return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")
}
async function progressFragment(snapshot=progressSnapshot()){
  const raw=new TextEncoder().encode(JSON.stringify(snapshot))
  if(typeof CompressionStream==="function"&&typeof DecompressionStream==="function"){
    const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))
    const compressed=new Uint8Array(await new Response(stream).arrayBuffer())
    if(compressed.length<raw.length)return compressedPrefix+encodeProgressBytes(compressed)
  }
  return progressPrefix+encodeProgressBytes(raw)
}
async function decodeProgress(hash){
  const valid=condition=>{if(!condition)throw Error("Invalid progress")}
  valid(hash.length<maxProgressSize)
  if(hash.startsWith(legacyMarker))hash=progressMarker+hash.slice(legacyMarker.length)
  const compressed=hash.startsWith(compressedPrefix)
  valid(compressed||hash.startsWith(progressPrefix))
  const data=hash.slice(progressPrefix.length)
  valid(/^[A-Za-z0-9_-]+$/.test(data))
  let bytes=Uint8Array.from(atob(data.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))
  if(compressed){
    // Limit input per pull as well as total output. A single gzip chunk can expand substantially.
    const compressedBytes=bytes
    let offset=0
    const source=new ReadableStream({
      pull(controller){
        const chunk=compressedBytes.subarray(offset,offset+256)
        offset+=chunk.length
        controller.enqueue(chunk)
        if(offset===compressedBytes.length)controller.close()
      }
    })
    const reader=source.pipeThrough(new DecompressionStream("gzip")).getReader()
    const chunks=[]
    let size=0
    while(true){
      const {value,done}=await reader.read()
      if(done)break
      size+=value.length
      if(size>maxProgressSize){await reader.cancel();throw Error("Progress too large")}
      chunks.push(value)
    }
    bytes=new Uint8Array(await new Blob(chunks).arrayBuffer())
  }
  return validateSnapshot(JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes)))
}
function validateSnapshot(snapshot){
  const valid=condition=>{if(!condition)throw Error("Invalid progress")}
  const index=(n,size)=>Number.isInteger(n)&&n>=0&&n<size
  const indices=(list,size)=>Array.isArray(list)&&list.length<=size&&new Set(list).size===list.length&&list.every(n=>index(n,size))
  valid(Array.isArray(snapshot)&&(snapshot.length===2||snapshot.length===3))
  const [last,rows,review]=snapshot
  if(snapshot.length===3)wordReview.validate(review)
  valid(library.some(l=>l.id===last)&&Array.isArray(rows)&&rows.length<=library.length)
  const lessons=new Map()
  for(const row of rows){
    valid(Array.isArray(row)&&row.length===8)
    const [id,version,section,done,marked,best,criteria,packed]=row
    const item=library.find(l=>l.id===id)
    valid(item&&item.version===version&&!lessons.has(id)&&index(section,item.sections.length)&&indices(done,item.sections.length))
    valid(Array.isArray(marked)&&marked.length<=item.words.length+item.sections.length+vocabulary.words.size&&new Set(marked).size===marked.length&&marked.every(k=>typeof k==="string"&&(k.startsWith("v:")?vocabulary.words.has(k.slice(2)):/^[sw](0|[1-9]\d*)$/.test(k)&&index(Number(k.slice(1)),k[0]==="w"?item.words.length:item.sections.length))))
    const questions=item.quiz.flatMap(g=>g.items)
    valid(best===null||index(best,questions.length+1))
    const count=Math.max(0,...item.sections.flatMap(s=>s.blocks.map(b=>b.criteria?.length||0)))
    valid(criteria&&typeof criteria==="object"&&!Array.isArray(criteria)&&Object.entries(criteria).every(([k,v])=>String(Number(k))===k&&index(Number(k),count)&&typeof v==="boolean"))
    let quiz=null
    if(packed!==null){
      valid(Array.isArray(packed)&&packed.length===4)
      const [order,position,finished,response]=packed
      const ids=order===null?questions.map((_,i)=>i):order
      const answers=index(response,questions.length+1)?Array(response).fill(true):response
      valid(indices(ids,questions.length)&&index(position,ids.length)&&typeof finished==="boolean"&&Array.isArray(answers)&&position<=answers.length&&answers.length<=ids.length&&(!finished||answers.length===ids.length))
      const results=answers.map((choice,i)=>{
        const id=ids[i],q=questions[id],right=q.tiles?q.order:[q.answer]
        const picked=choice===true?right.slice():choice
        valid(indices(picked,(q.tiles||q.options).length)&&picked.length>0&&(q.tiles||picked.length===1))
        const answer=q.tiles?picked.map(j=>q.tiles[j]).join(" "):q.options[picked[0]]
        return {id,picked,answer,ok:sameOrder(picked,right)}
      })
      quiz={ids,index:position,results,finished}
    }
    lessons.set(id,{section,done,marked,best,criteria,quiz})
  }
  return {last,lessons,review}
}

function progressAddress(){
  const address=location.href
  try{
    const url=new URL(address)
    if(!/^https?:$/.test(url.protocol)||url.username||url.password||/^(localhost|127\.|\[::1\])/.test(url.hostname))return null
    url.hash=""
    return url
  }catch{return null}
}
function progressQR(link){
  // Byte mode, version 40 capacity at medium and low error correction.
  if(link.length>2953)return null
  const qr=new ProgressQR.QRCode(0,link.length<=2331?ProgressQR.levels.M:ProgressQR.levels.L)
  qr.addData(link)
  qr.make()
  const modules=qr.getModuleCount(),scale=5,margin=4
  const canvas=document.createElement("canvas")
  canvas.width=canvas.height=(modules+margin*2)*scale
  canvas.className="progress-qr"
  canvas.setAttribute("role","img")
  canvas.setAttribute("aria-label",lessonTranslation("Scan to import progress"))
  const ctx=canvas.getContext("2d")
  ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.fillStyle="black"
  for(let y=0;y<modules;y++)for(let x=0;x<modules;x++)if(qr.isDark(y,x))ctx.fillRect((x+margin)*scale,(y+margin)*scale,scale,scale)
  return canvas
}
async function showProgressLinks(){
  modal("Transfer progress",'<div id="progress-output" aria-live="polite"></div>'+
    '<label class="progress-field">Import a progress file<input type="file" id="progress-file" accept=".txt,.json,text/plain,application/json"></label>')
  const out=$("#progress-output")
  const data=progressSnapshot()
  const snapshot=await progressFragment(data)
  if(!out.isConnected)return
  const backup=document.createElement("a")
  backup.download="saemi-progress.txt"
  backup.href="data:text/plain;charset=utf-8,"+encodeURIComponent(snapshot)
  backup.textContent=lessonTranslation("Download progress file")
  const base=progressAddress()
  if(base){
    base.hash=snapshot
    const qr=progressQR(base.href)
    out.innerHTML='<p>'+(qr?"Scan with your phone camera, then confirm the import.":"This snapshot is too large for one QR code. Copy the link or download the progress file.")+'</p>'+
      '<p class="small">Anyone with the link can read this snapshot.</p>'+
      '<label class="progress-field">Progress link<textarea id="progress-link" readonly rows="3"></textarea></label><p class="small"><span>Link length</span> · '+base.href.length+'</p>'+btn("copyProgress","Copy link","secondary")
    if(qr)out.prepend(qr)
    $("#progress-link").value=base.href
  }else{
    out.innerHTML="<p>This address is local to this device. Download your progress file, open your published course, and import the file under Transfer progress. You can then share a QR code from that site.</p>"
  }
  const json=document.createElement("a")
  json.download="saemi-progress.json"
  json.href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(data))
  json.textContent=lessonTranslation("Download JSON backup")
  out.append(backup,json)
  translateView(out)
}
async function copyProgressLink(){
  const field=$("#progress-link")
  field.focus();field.select()
  try{await navigator.clipboard.writeText(field.value);notify("Link copied.")}
  catch{notify("Select and copy the link.")}
}
function clearProgressLink(){
  if(isProgressHash(location.hash)){
    const plainURL=new URL(location.href)
    plainURL.hash=""
    try{history.replaceState(history.state,"",plainURL)}
    catch{location.replace(plainURL)}
  }
}
function dismissProgressPreview(){
  if(!pendingProgress)return
  pendingProgress=null
  clearProgressLink()
}
document.addEventListener("close",event=>{
  if(event.target.id==="dialog"&&!event.target.open)dismissProgressPreview()
},true)
document.addEventListener("cancel",event=>{
  if(event.target.id==="dialog")dismissProgressPreview()
},true)
function progressReadFailed(){
  pendingProgress=null
  $("#dialog").close()
  notify("Couldn't read that progress. Nothing was imported.")
  clearProgressLink()
}
async function previewProgress(source,jsonFile=false){
  const request=++previewRequest
  const hash=typeof source==="string"?source:location.hash
  pendingProgress=null
  if(!jsonFile&&!isProgressHash(hash))return
  try{
    const decoded=jsonFile?validateSnapshot(JSON.parse(hash)):await decodeProgress(hash)
    if(request!==previewRequest)return
    pendingProgress=decoded
    modal("Import progress?",'<p>Completed sections and bookmarks will be combined. Your highest scores are kept. For lessons in the link, the saved section, self-checks and any included quiz attempt will be restored.</p>'+
      '<p><span>Lessons in this snapshot</span> · '+pendingProgress.lessons.size+'</p>'+
      (decoded.review?'<p>'+escapeHTML(lessonTranslation("Scheduled review cards: {n}").replace("{n}",decoded.review.length))+'</p>':"")+btn("importProgress","Import progress","primary compact"))
  }catch{if(request===previewRequest)progressReadFailed()}
}
function importProgress(){
  if(!pendingProgress||!$("#dialog").open||!$("#dialog [data-action=importProgress]"))return
  const updates=new Map()
  for(const [id,incoming] of pendingProgress.lessons){
    const key=id+"-v"+library.find(l=>l.id===id).version
    const local=loadLocal(key,{})
    const best=Math.max(local.best??-1,incoming.best??-1)
    const merged={...local,...incoming,best:best<0?null:best,quiz:incoming.quiz??local.quiz??null,
      done:[...new Set([...(local.done||[]),...incoming.done])],marked:canonicalMarks([...(local.marked||[]),...incoming.marked],library.find(l=>l.id===id)),
      criteria:{...local.criteria,...incoming.criteria}}
    updates.set(key,JSON.stringify(merged))
  }
  // Keep the disk copy atomic. If storage fails, retain the whole import for this visit.
  if(pendingProgress.review)updates.set(wordReview.storage,wordReview.merged(pendingProgress.review))
  const backup=new Map()
  let sessionOnly=false
  try{
    for(const [key,data] of updates){
      const previous=localStorage.getItem("haru:"+key)
      localStorage.setItem("haru:"+key,data)
      backup.set(key,previous)
    }
    for(const key of updates.keys())sessionValues.delete(key)
  }catch{
    for(const [key,value] of backup){
      if(value===null)localStorage.removeItem("haru:"+key)
      else localStorage.setItem("haru:"+key,value)
    }
    for(const [key,data] of updates)sessionValues.set(key,data)
    sessionOnly=true
  }
  const last=pendingProgress.last
  pendingProgress=null
  $("#dialog").close()
  clearProgressLink()
  start(last)
  notify(sessionOnly?"Progress imported for this visit only.":"Progress imported.")
}

document.addEventListener("change",async event=>{
  if(event.target.id!=="progress-file")return
  const file=event.target.files[0]
  if(!file)return
  const request=++previewRequest
  pendingProgress=null
  try{
    if(file.size>maxProgressSize)throw Error()
    const hash=(await file.text()).trim()
    if(request!==previewRequest)return
    const jsonFile=hash.startsWith("[")
    if(!jsonFile&&!isProgressHash(hash))throw Error()
    await previewProgress(hash,jsonFile)
  }catch{if(request===previewRequest)progressReadFailed()}
})
