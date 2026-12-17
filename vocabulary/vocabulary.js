// Keep lesson positions for saved words, but index the course by meaning.
function buildVocabulary(lessons){
  const words=new Map(),families=new Map(),byLesson=new Map()
  const details=new Map(lessons.flatMap(l=>Object.entries(l.wordDetails||{})))
  for(const [glyph,reading,meaning] of hanjaCharacters){
    families.set(glyph,{key:glyph,reading,meaning,kind:"Hanja",members:[]})
  }
  const supplements=new Map(familyWords.map(([key,en,original,id])=>{
    const [form,...variants]=original.split("/")
    const hanja=familyCharacters[key]||form.replace(/[^\p{Script=Han}]/gu,"")
    return [key,{key,ko:key.split("#")[0],en,form,hanja,variants,id,note:familyNotes[key]}]
  }))
  for(const {key,en,form,origin,note} of dialogueWords){
    supplements.set(key,{key,ko:key.split("#")[0],en,form,origin,note,
      hanja:form.replace(/[^\p{Script=Han}]/gu,""),variants:[]})
  }
  function addWord(info){
    const {key,hanja,variants,...rest}=info
    const entry={key,hanja,...rest,variant:variants.join(" / "),
      occurrences:[],roots:[],examples:[],together:new Set()}
    words.set(key,entry)
    for(const c of new Set(hanja+variants.join(""))){
      const root=families.get(c)
      // Extra words show their full form, but only shared characters have a family.
      if(!root&&supplements.get(key)?.hanja.includes(c))continue
      if(!root)throw Error("Missing character in hanjaCharacters: "+c+" for "+key)
      root.members.push(entry)
      entry.roots.push(root)
    }
    return entry
  }
  for(const l of lessons){
    const senses=l.wordSenses||wordSenses[l.id]||{}
    const rows=l.words.map(([ko,en,group,hint],index)=>{
      const key=senses[ko]||ko,local=details.get(key)
      const extra=supplements.get(key)
      const hanja=local?.hanja||wordHanja[key]||extra?.hanja||""
      const entry=words.get(key)||addWord({key,ko,en,hanja,id:extra?.id,origin:local?.origin,
        variants:variantHanja[key]||extra?.variants||[],
        form:local?.form||mixedForms[key]||extra?.form||hanja,
        note:local?.note||wordNotes[key]||extra?.note||""})
      const row={entry,l,index,en,group,hint}
      entry.occurrences.push(row)
      return row
    })
    byLesson.set(l.id,rows)
  }
  for(const info of supplements.values())if(!words.has(info.key))addWord({...info,extra:true})
  function addGroup(kind,[key,meaning,keys]){
    const members=keys.map(k=>words.get(k)).filter(Boolean)
    if(!members.length)return
    const family={key,meaning,kind,members}
    families.set(key,family)
    for(const entry of members)entry.roots.push(family)
  }
  for(const row of koreanFamilies)addGroup("Korean roots",row)
  for(const row of grammarFamilies)addGroup("Grammar",row)
  for(const row of borrowingGroups)addGroup("Borrowings",row)
  for(const l of lessons)for(const [kind,...row] of l.wordFamilies||[])addGroup(kind,row)
  const addExample=(keys,ko,en)=>{
    for(const key of keys){
      const entry=words.get(key)
      if(!entry)continue
      entry.examples.push([ko,en])
      for(const k of keys)if(k!==key&&words.has(k))entry.together.add(words.get(k))
    }
  }
  for(const {key,examples} of dialogueWords){
    for(const [ko,en] of examples)addExample([key],ko,en)
  }
  for(const row of wordExamples)addExample(...row)
  for(const row of familyExamples)addExample(...row)
  for(const l of lessons)for(const [key,info] of Object.entries(l.wordDetails||{})){
    for(const [ko,en] of info.examples||[])addExample([key],ko,en)
  }
  for(const entry of words.values()){
    const {key,ko,form,hanja,variant,occurrences,roots}=entry
    entry.origin??=hanja?(form===hanja?"Sino-Korean":"Mixed formation"):
      roots.some(r=>r.kind==="Borrowings")?"Loanword":
      "은 는 이 가 을 를 에 에서 까지 부터 께서 께 이다 이에요 예요".split(" ").includes(key)?"Grammar":
      key==="서울"?"Place name":key==="원"?"Currency":key==="과일"?"Everyday noun":
      ko.includes(" ")?"Expression":"Native Korean"
    entry.search=[ko,entry.en,form,hanja,variant,entry.origin,entry.note,...occurrences.flatMap(r=>[r.en,r.hint]),
      ...roots.flatMap(r=>[r.key,r.reading,alternateReadings[r.key],r.meaning])].join(" ").toLowerCase()
  }
  const index=[...families.values()].filter(f=>f.members.length)
    .sort((a,b)=>b.members.length-a.members.length)
  for(const f of index){
    f.readings=[f.reading,alternateReadings[f.key]].filter(Boolean)
    f.common=f.kind==="Hanja"?!!learnerCounts[f.key]:f.kind==="Korean roots"&&f.members.length>=4
    f.search=[f.key,f.meaning,...f.readings,...f.members.flatMap(e=>[e.ko,e.en,e.hanja,e.variant])].join(" ").toLowerCase()
  }
  return {words,families,byLesson,index}
}
const vocabulary=buildVocabulary(window.HARU_LESSONS)
const unitName=l=>l.number==="00"?lessonTranslation("Intro"):explanationLanguage==="zh-Hans"?"第 "+l.number+" 课":"Lesson "+l.number
const localRow=entry=>entry.occurrences.find(row=>row.l===lesson)
const vocabTabs={local:"This lesson",course:"All words",roots:"Hanja & roots"}
let vocabTab="local",vocabDetail=null
const wordBatchSize=30
let wordLimit=wordBatchSize
const vocabTrail=[]
// Read legacy lesson-index bookmarks alongside stable dictionary sense keys.
let savedWords=new Set()
function savedKey(mark,owner){
  if(mark.startsWith("v:"))return mark.slice(2)
  if(mark.startsWith("w"))return vocabulary.byLesson.get(owner.id)[Number(mark.slice(1))]?.entry.key
}
function refreshSavedWords(){
  savedWords=new Set()
  for(const owner of library){
    const progress=owner===lesson?state:loadLocal(owner.id+"-v"+owner.version,null)
    for(const mark of progress?.marked||[]){
      const key=savedKey(mark,owner)
      if(vocabulary.words.has(key))savedWords.add(key)
    }
  }
}
function setWordSaved(key,saveWord){
  if(saveWord){
    if(!savedWords.has(key))state.marked.push("v:"+key)
  }else{
    for(const owner of library){
      const storageKey=owner.id+"-v"+owner.version
      const progress=owner===lesson?state:loadLocal(storageKey,null)
      if(!progress)continue
      const marked=progress.marked.filter(mark=>savedKey(mark,owner)!==key)
      if(marked.length===progress.marked.length)continue
      progress.marked=marked
      if(owner!==lesson)persist(storageKey,progress)
    }
  }
}
function resetVocabulary(tab="local"){
  wordLimit=wordBatchSize
  vocabTab=tab
  query=category=""
  vocabDetail=null
  vocabTrail.length=0
}
function followWord(kind,key,trigger){
  // Preserve filters and keyboard position even after several word → root → word hops.
  vocabTrail.push({detail:vocabDetail,from:mode,top:scrollY,triggerId:trigger.id,action:trigger.dataset.action,value:key,
    card:trigger.closest(".vocab-entry")?.querySelector(".open-word")?.dataset.value})
  vocabDetail={kind,key}
  view("vocab",section,true)
}
function backToWords(){
  const previous=vocabTrail.pop()
  vocabDetail=previous.detail
  mode=previous.from
  render()
  const target=(previous.triggerId&&document.getElementById(previous.triggerId))||[...study.querySelectorAll("[data-action]")].find(b=>
    b.dataset.action===previous.action&&b.dataset.value===previous.value&&
    (!previous.card||b.closest(".vocab-entry")?.querySelector(".open-word")?.dataset.value===previous.card))
  if(target){
    for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==="DETAILS")p.open=true
    target.focus({preventScroll:true})
  }else study.focus({preventScroll:true})
  window.scrollTo(0,previous.top)
}
function dialogueEntry(surface,owner){
  const key=owner.dialogueSenses?.[surface]??dialogueForms[surface]??surface
  return vocabulary.words.get(key)
}
function dialogueMeaning(sentence,blockIndex,rowIndex){
  let wordIndex=0
  return sentence.split(/([가-힣]+)/u).map(surface=>{
    if(!/^[가-힣]+$/u.test(surface))return escapeHTML(surface)
    const entry=dialogueEntry(surface,lesson)
    if(!entry)return escapeHTML(surface)
    let label=escapeHTML(surface)
    if(entry.hanja){
      // Keep particles and endings outside the annotation when the stem is visible.
      const prefix=entry.ko.slice(0,entry.hanja.length)
      const boundary=entry.form.startsWith(entry.hanja)&&surface.startsWith(prefix)?prefix.length:
        surface.startsWith(entry.ko)?entry.ko.length:surface.length
      label=escapeHTML(surface.slice(0,boundary))+'<span class="inline-hanja">['+escapeHTML(entry.hanja)+']</span>'+escapeHTML(surface.slice(boundary))
    }
    return btn("previewWord",label,"word meaning-word",entry.key,
      'lang="ko" aria-haspopup="dialog" id="meaning-'+blockIndex+'-'+rowIndex+'-'+wordIndex+++'"')
  }).join("")
}
function previewWord(trigger){
  const entry=vocabulary.words.get(trigger.dataset.value)
  const note=entry.note||localRow(entry)?.hint||entry.occurrences[0]?.hint
  const example=entry.examples[0]
  trigger.focus({preventScroll:true})
  modal(entry.ko,'<div class="form-line">'+wordForm(entry)+'<strong>'+escapeHTML(wordMeaning(entry))+'</strong></div>'+
    (note&&note!==entry.hanja?'<p>'+escapeHTML(lessonTranslation(note))+'</p>':"")+
    (example?'<p><span lang="ko">'+escapeHTML(example[0])+'</span><br>'+escapeHTML(lessonTranslation(example[1]))+'</p>':"")+
    btn("exploreWord","Explore vocabulary entry","primary",trigger.id))
}
function wordLabel(entry){
  return '<span lang="ko">'+escapeHTML(entry.ko)+'</span>'
}
function wordSound(entry){
  return '<div class="vocab-ko">'+speakBtn(entry.ko,wordLabel(entry)+icon("sound",18),"text-btn")+'</div>'
}
function familyMeaning(f){
  return lessonLocales[explanationLanguage]?.familyMeanings?.[f.key]??f.meaning
}
function rootButton(f,expanded=false){
  const reading=f.readings.join(" / ")
  const title=[lessonTranslation(f.key),reading,familyMeaning(f)].filter(Boolean).join(" · ")
  return btn("family",'<b lang="ko">'+escapeHTML(lessonTranslation(f.key))+'</b>'+
    (reading?' <span lang="ko">'+escapeHTML(reading)+'</span>':"")+
    (expanded?'<span>'+escapeHTML(familyMeaning(f))+'</span>':""),
    "root-link"+(expanded?" full":""),f.key,'title="'+attr(title)+'" aria-label="'+attr(title+" · "+f.members.length+" "+lessonTranslation("words"))+'"')
}
function componentLinks(entry,expanded=false){
  return entry.roots.length?'<div class="components">'+entry.roots.map(f=>rootButton(f,expanded)).join("")+'</div>':""
}
function wordForm(entry){
  return entry.form?'<span class="word-form" lang="ko">'+escapeHTML(entry.form+(entry.variant?" / "+entry.variant:""))+'</span>':""
}
function wordPrompt(l){
  const prompt=l.wordPrompt||wordPrompts[l.id]
  if(!prompt)return ""
  const [key,question]=prompt,entry=vocabulary.words.get(key)
  return '<div class="family-prompt">'+tagline("Word families")+'<div class="form-line">'+wordSound(entry)+wordForm(entry)+'</div>'+
    '<p>'+prose(question)+'</p><details><summary>Reveal the connection '+icon("down",16)+'</summary>'+
    '<p>'+prose(entry.note)+'</p>'+componentLinks(entry,true)+'</details>'+
    btn("wordPage","Explore "+escapeHTML(entry.ko)+" →","text-btn",key)+'</div>'
}
let reviewCards=[]
function startWordReview(source){
  refreshSavedWords()
  const keys=source==="saved"?[...savedWords]:vocabulary.byLesson.get(lesson.id).map(row=>row.entry.key)
  reviewCards=[...new Set(keys)]
  showReviewCard()
}
function showReviewCard(revealed=false){
  stopSound()
  const entry=vocabulary.words.get(reviewCards[0])
  if(!entry){
    modal("Word review",'<p>Review complete.</p>'+btn("close","Done","primary"))
    $("#dialog .primary").focus()
    return
  }
  const hint=lessonTranslation("Cards left: {n}").replace("{n}",reviewCards.length)
  const controls=revealed?'<p>'+wordForm(entry)+' <strong>'+escapeHTML(wordMeaning(entry))+'</strong></p>'+
    '<div class="actions">'+btn("rateCard","Practice again","secondary","again")+btn("rateCard","Got it","primary","known")+'</div>':
    '<p>Say the meaning aloud, then check your answer.</p>'+btn("revealCard","Show meaning","primary")
  modal("Word review",'<p class="small">'+escapeHTML(hint)+'</p>'+wordSound(entry)+controls)
  $("#dialog [data-action="+(revealed?"rateCard":"revealCard")+"]").focus()
}
function vocabPage(){
  const tabs=Object.entries(vocabTabs).map(([key,title])=>btn("wordTab",title,key===vocabTab&&!vocabDetail?"selected":"",key,
    'aria-pressed="'+(key===vocabTab&&!vocabDetail)+'"')).join("")
  const header='<section class="panel vocab"><div class="heading"><h2>Vocabulary</h2><span id="found" aria-live="polite"></span></div>'+
    '<div class="vocab-tabs" role="group" aria-label="Browse vocabulary">'+tabs+'</div>'
  if(vocabDetail){
    const prev=vocabTrail.at(-1)
    const label=prev.from==="about"?"About this course":prev.from==="lesson"?"Lesson":prev.detail?
      (prev.detail.kind==="family"?prev.detail.key:vocabulary.words.get(prev.detail.key).ko):vocabTabs[vocabTab]
    return header+btn("wordBack",escapeHTML(lessonTranslation("← Back to {page}").replace("{page}",()=>lessonTranslation(label))),"text-btn vocab-back")+'<div id="word-detail"></div></section>'
  }
  const roots=vocabTab==="roots",local=vocabTab==="local"
  const categories=local?["All",...new Set(lesson.words.map(row=>row[2])),"Saved"]:
    roots?["All","Common roots","Hanja","Korean roots","Borrowings","Grammar"]:["All","Saved","Extra words","Sino-Korean","Mixed formation","Native Korean","Loanword","Grammar"]
  const help=!roots?"Tap Korean to listen. Open a word for examples, origins and related words.":
    category==="Common roots"?"Each Hanja appears in at least eight words across levels A and B of the NIKL learner list. Each Korean root connects at least four words here.":
    "Choose a family to explore related words. Try Common roots to start with characters and roots you’ll see often."
  const review=vocabTab==="local"?btn("reviewWords","Review this lesson","secondary","lesson"):
    vocabTab==="course"&&savedWords.size?btn("reviewWords","Review saved words","secondary","saved"):""
  return header+review+'<p class="small">'+help+'</p><label class="input">'+icon("search")+'<input id="search" type="search" value="'+attr(query)+'" placeholder="'+
    (roots?"Search 學, 학 or study":"Korean, English or Hanja")+'" aria-label="Search vocabulary"></label>'+
    '<div class="chips">'+categories.map((c,i)=>btn("filter",escapeHTML(c),(category||"All")===c?"on":"",i?c:"",'aria-pressed="'+((category||"All")===c)+'"')).join("")+'</div><div id="word-list"></div>'+
    (vocabTab==="course"?btn("moreWords","Show more words","secondary","","hidden aria-controls='word-list'"):"")+'</section>'
}
function wordMeaning(entry,english=entry.en){
  return lessonLocales[explanationLanguage]?.meanings?.[entry.key]??english
}
function wordCard(entry,row){
  const local=localRow(entry)
  const current=row||local||entry.occurrences[0]||entry
  const {en,hint=""}=current
  const note=hint===entry.hanja?"":explanationLanguage==="en"&&hint.startsWith(entry.hanja+" · ")?
    hint.slice(entry.hanja.length).replace(/^ · /,""):hint
  const origin=row?"":'<div class="small">'+escapeHTML(lessonTranslation(entry.origin))+" · "+(entry.extra?lessonTranslation("Extra vocabulary"):entry.occurrences.map(r=>unitName(r.l)).join(", "))+'</div>'
  return '<article class="vocab-entry" data-lesson="'+attr((current.l||lesson).id)+'"><div class="spread">'+wordSound(entry)+bookmark("v:"+entry.key,entry.ko)+'</div>'+
    '<div class="form-line"><strong>'+escapeHTML(wordMeaning(entry,en))+'</strong>'+wordForm(entry)+'</div>'+origin+
    (row&&note?'<div class="meaning">'+prose(note)+'</div>':"")+guide(entry.ko,current.l)+componentLinks(entry)+
    btn("wordPage",escapeHTML(lessonTranslation("Examples ({count}) & origins →").replace("{count}",entry.examples.length)),"text-btn open-word",entry.key,'aria-label="'+attr(entry.ko+" · "+wordMeaning(entry,en)+" · Examples and origins")+'"')+'</article>'
}
function familyCard(f){
  const n=f.members.length
  return btn("family",'<span class="family-tile-head"><b lang="ko">'+escapeHTML(lessonTranslation(f.key))+'</b>'+
    (f.reading?'<strong lang="ko">'+escapeHTML(f.readings.join(" / "))+'</strong>':"")+'<span class="small">'+n+(n===1?" word":" words")+'</span></span>'+
    '<span>'+escapeHTML(familyMeaning(f))+'</span><span class="small" lang="ko">'+f.members.slice(0,4).map(e=>escapeHTML(e.ko)).join(" · ")+(n>4?" …":"")+'</span>',
    "family-tile",f.key)
}
function renderWords(append=false){
  if(vocabDetail){
    const {kind,key}=vocabDetail
    $("#word-detail").innerHTML=kind==="family"?familyPage(vocabulary.families.get(key)):wordPage(vocabulary.words.get(key))
    translateView($("#word-detail"))
    return
  }
  const term=query.trim().toLowerCase().normalize()
  const wordMatch=e=>e.search.includes(term)||wordMeaning(e).includes(term)
  const listElement=$("#word-list")
  const start=append?listElement.childElementCount:0
  let rows,total,matchCount,unit="words"
  if(vocabTab==="roots"){
    total=vocabulary.index.length
    unit="groups"
    const matches=vocabulary.index.filter(f=>(!category||category===f.kind||(category==="Common roots"&&f.common))&&(f.search.includes(term)||familyMeaning(f).includes(term)||f.members.some(wordMatch)))
    const rank=f=>f.key.toLowerCase()===term?0:f.readings.includes(term)?1:f.meaning.toLowerCase().includes(term)?2:3
    if(term)matches.sort((a,b)=>rank(a)-rank(b))
    rows=matches.map(familyCard)
  }else if(vocabTab==="course"){
    total=vocabulary.words.size
    const matches=[...vocabulary.words.values()].filter(e=>(!category||(category==="Saved"&&savedWords.has(e.key))||category===e.origin||(category==="Extra words"&&e.extra))&&wordMatch(e))
    const rank=e=>e.ko===term?0:e.hanja.includes(term)||e.ko.includes(term)||e.en.toLowerCase().includes(term)?1:2
    if(term)matches.sort((a,b)=>rank(a)-rank(b))
    matchCount=matches.length
    rows=matches.slice(start,wordLimit).map(e=>wordCard(e))
    $('[data-action="moreWords"]').hidden=matchCount<=wordLimit
  }else{
    const list=vocabulary.byLesson.get(lesson.id)
    total=list.length
    rows=list.filter(({entry,index,group})=>wordMatch(entry)&&(!category||
      (category==="Saved"?savedWords.has(entry.key):category===group))).map(row=>wordCard(row.entry,row))
  }
  $("#found").textContent=(matchCount??rows.length)+" / "+total+" "+unit
  if(append){
    listElement.insertAdjacentHTML("beforeend",rows.join(""))
    for(const card of Array.from(listElement.children).slice(start))translateView(card)
    listElement.children[start]?.querySelector(".open-word")?.focus()
  }else{
    listElement.innerHTML=rows.join("")||'<p class="empty">'+(category==="Saved"&&!term?"Bookmark vocabulary to see it here.":"No matches. Try another word or filter.")+'</p>'
    translateView(listElement)
  }
  translateView($("#found"))
}
function meaningLink(f){
  const e=vocabulary.words.get(meaningLinks[f.key])
  return e?'<div class="meaning-link"><span>Similar meaning in Korean</span>'+btn("wordPage",wordLabel(e)+" · "+escapeHTML(wordMeaning(e))+" →","text-btn",e.key)+'</div>':""
}
function familyPage(f){
  const n=f.members.length
  const label=f.kind==="Borrowings"?"Shared source language":f.kind==="Grammar"?"Shared grammar":"Word family"
  const siteCount=lessonTranslation(n===1?"{count} word here":"{count} words here").replace("{count}",n)
  const listCount=learnerCounts[f.key]
  const listLink=listCount?' · <a href="'+learnerListURL+'" target="_blank" rel="noopener noreferrer">'+
    escapeHTML(lessonTranslation("{count} words in NIKL levels A and B ↗").replace("{count}",listCount))+'</a>':""
  return tagline(label)+'<div class="form-line"><h2 lang="ko">'+escapeHTML(lessonTranslation(f.key))+'</h2>'+
    f.readings.map(k=>word(k)+listen(k,17)).join(" / ")+'<strong>'+escapeHTML(familyMeaning(f))+'</strong></div>'+
    '<p class="small">'+escapeHTML(siteCount)+listLink+'</p>'+
    meaningLink(f)+'<div id="word-list">'+f.members.map(e=>wordCard(e)).join("")+'</div>'
}
function dictionaryLink(entry){
  const id=entry.id||dictionaryEntries[entry.key]
  const headword=({"안녕하세요":"안녕하다","한 번":"번","만나서 반가워요":"반갑다","저는":"저","저도":"저","저의":"저","제가":"저",
    "아파":"아프다","어때요":"어떻다","어떻게":"어떻다","갈게요":"가다","이에요":"이다","예요":"이다","주세요":"주다",
    "보여 주다":"보이다","할 수 있다":"수","뭐예요":"뭐","아니에요":"아니다","검은색":"검다"})[entry.ko]||entry.ko
  const language=explanationLanguage==="zh-Hans"?"chn":"eng"
  return "https://krdict.korean.go.kr/"+language+"/"+(id?"dicSearch/SearchView?ParaWordNo="+id:
    "dicMarinerSearch/search?mainSearchWord="+encodeURIComponent(headword)+"&nation="+language)
}
function referenceFor(entry){
  return originReferences[({"한 번":"한번","살다":"사람"})[entry.key]||entry.key]
}
function vocabularySources(l){
  const refs=[["National Institute of Korean Language","한국어 학습용 어휘 목록 · Common roots",learnerListURL]]
  for(const {entry} of vocabulary.byLesson.get(l.id)){
    const source=referenceFor(entry)
    if(source)refs.push([source[2]||"National Institute of Korean Language",source[0],source[1]])
    if(entry.hanja||entry.origin==="Loanword")refs.push(["Korean Basic Dictionary",entry.ko+" · "+wordMeaning(entry),dictionaryLink(entry)])
  }
  return refs
}
function wordPage(entry){
  const {ko,origin,examples,occurrences}=entry,row=localRow(entry)
  const current=row||occurrences[0]||entry
  const source=referenceFor(entry)
  const note=entry.note||current.hint
  const meanings=Object.keys(meaningLinks).filter(c=>meaningLinks[c]===entry.key).map(c=>vocabulary.families.get(c))
  const related=[...entry.together].filter(e=>e.origin!=="Grammar").slice(0,5)
  const links=occurrences.map(r=>btn("openLesson",unitName(r.l)+" · "+escapeHTML(wordMeaning(entry,r.en)),"",r.l.id)).join("")
  const external=(label,url)=>'<a href="'+attr(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(lessonTranslation(label))+' ↗</a>'
  return '<article class="word-study" data-lesson="'+attr((current.l||lesson).id)+'">'+tagline(origin)+'<div class="spread"><div class="form-line">'+wordSound(entry)+wordForm(entry)+
    '<strong>'+escapeHTML(wordMeaning(entry,current.en))+'</strong></div>'+bookmark("v:"+entry.key,ko)+'</div>'+guide(ko,current.l)+
    (note&&note!==entry.hanja&&note!==origin?'<p>'+prose(note)+'</p>':"")+componentLinks(entry,true)+
    '<div class="word-sources">'+external("Korean Basic Dictionary",dictionaryLink(entry))+(source?external(source[0],source[1]):"")+'</div>'+
    (meanings.length?'<h3>Hanja with a similar meaning</h3><div class="components">'+meanings.map(f=>rootButton(f,true)).join("")+'</div>':"")+
    '<h3>Examples</h3><div class="examples">'+examples.map(example=>renderExample(example,current.l)).join("")+'</div>'+
    (related.length?'<h3>Used together</h3><div class="chips">'+related.map(e=>btn("wordPage",wordLabel(e)+" · "+escapeHTML(wordMeaning(e)),"",e.key)).join("")+'</div>':"")+
    (links?'<h3>Open in a lesson</h3><div class="chips">'+links+'</div>':"")+'</article>'
}
