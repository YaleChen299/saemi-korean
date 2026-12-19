// Data lives in lessons/*.js. This renderer is shared by every lesson.
const library=window.HARU_LESSONS
let lesson,state,items,section,mode,query="",category="",picked=[],menu=false
const widgets=new Map()
const idKey=()=>lesson.id+"-v"+lesson.version
function save(){
  state.marked=canonicalMarks(state.marked,lesson)
  persist(idKey(),state)
}
const study=$("#study")
const keyFor=i=>section+"-"+i
const getBlock=i=>lesson.sections[section].blocks[i]
const range=n=>Array.from({length:n},(_,i)=>i)
function start(id,remember=true){
  lesson=library.find(l=>l.id===id)||library[0]
  items=lesson.quiz.flatMap((g,i)=>g.items.map(q=>({...q,category:g.name,group:i})))
  state=loadLocal(idKey(),{done:[],marked:[],section:0,quiz:null,best:null})
  section=lesson.sections[state.section]?state.section:0
  menu=false;mode="lesson";resetVocabulary();picked=[];widgets.clear()
  if(remember)persist("last",lesson.id)
  renderSound();render()
}
function renderHero(){
  const [title,accent]=lessonTitleParts(lesson)
  const tag='<span class="lesson-tag">'+(lesson.number==="00"?"Intro":"Lesson "+escapeHTML(lesson.number))+(library.length>1?icon("down",15):"")+'</span>'
  $("#hero").innerHTML='<div class="banner">'+
    (lesson.art?'<img class="landscape" src="'+attr(lesson.art)+'" alt="'+attr(lesson.artAlt)+'">':'')+
    '<div class="intro"><div class="meta">'+(library.length>1?btn("library",tag):tag)+
    '<span>'+icon("level",17)+escapeHTML(lesson.level)+'</span><span>'+icon("clock",17)+lesson.minutes+' min</span></div>'+
    '<h1>'+escapeHTML(title)+(accent?'<br><span>'+escapeHTML(accent)+'</span>':'')+'</h1>'+
    speakBtn(lesson.korean,'<span lang="ko">'+escapeHTML(lesson.korean)+'</span>'+icon("sound",19),"hero-ko")+'</div></div>'
  $("#hero").style.setProperty("--sky",lesson.sky||"#d7f5e8")
}
function render(){
  if(aboutNavigationReady){
    if(mode==="about"&&!location.hash)history.replaceState(null,"","#about")
    if(mode!=="about"&&location.hash==="#about")history.replaceState(null,"",location.href.split("#")[0])
  }
  stopSound()
  $("#status").classList.remove("show")
  $("#tabs").innerHTML=btn("library",icon("grid",19)+"Course","","",'aria-haspopup="dialog"')+[["lesson","book","Lesson"],["vocab","cards","Vocabulary"],["quiz","quiz","Quiz"]].map(([id,ic,name])=>
    btn("mode",icon(ic,20)+name,mode===id?"active":"",id,mode===id?'aria-current="page"':'')).join("")
  refreshSavedWords()
  $("#saved").innerHTML=icon("bookmark",23)+(state.marked.length||savedWords.size?'<span class="pin"></span>':'')
  if(mode==="lesson"){
    renderHero();study.innerHTML=sectionPage()
  }
  else{
    $("#hero").innerHTML=""
    if(mode==="about")study.innerHTML=aboutPage()
    else if(mode==="vocab"){study.innerHTML=vocabPage();renderWords()}
    else{if(!state.quiz)resetQuiz();study.innerHTML=quizPage()}
  }
  renderWordMode()
  translateView($("#tabs"))
  translateView($("#hero"))
  translateView(study)
  document.title=mode==="about"?"새미 · "+lessonTranslation("About this course"):"새미 · "+lessonDisplayTitle(lesson)
}
function jump(top=false){
  if(top || window.scrollY<20 && mode==="lesson"&&section===0)window.scrollTo(0,0)
  else window.scrollTo(0,Math.max(0,study.getBoundingClientRect().top+scrollY-20))
  study.focus({preventScroll:true})
}
function view(page,num=section,top=false){
  mode=page
  menu=false
  if(mode==="lesson"){state.section=section=num;save()}
  render();jump(top)
}
function bookmark(id,label,showLabel=false){
  if(id.startsWith("w"))id="v:"+savedKey(id,lesson)
  const on=id.startsWith("v:")?savedWords.has(id.slice(2)):state.marked.includes(id)
  const title=(on?"Remove bookmark for ":"Bookmark ")+label
  const caption=showLabel?escapeHTML(lessonTranslation(on?"Saved":"Save")):""
  return btn("mark",icon("bookmark",showLabel?18:21)+caption,(showLabel?"lookup-save mark":"ico mark")+(on?" marked":""),id,'aria-label="'+attr(title)+'" title="'+attr(title)+'" aria-pressed="'+on+'"')
}
function savedModal(){
  refreshSavedWords()
  const entries=state.marked.filter(id=>id.startsWith("s")).map(id=>{
    const idx=Number(id.slice(1)),isWord=id.startsWith("w")
    const content=isWord?word(lesson.words[idx][0])+'<span>'+escapeHTML(lesson.words[idx][1])+'</span>':btn("section",escapeHTML(lesson.sections[idx].title),"text-btn",idx)
    return '<div class="saved-row">'+content+bookmark(id,"this item")+'</div>'
  })
  for(const key of savedWords){
    const entry=vocabulary.words.get(key)
    entries.push('<div class="saved-row">'+btn("savedWord",wordLabel(entry)+" · "+escapeHTML(wordMeaning(entry)),"text-btn",key)+bookmark("v:"+key,entry.ko)+'</div>')
  }
  modal("Saved items",(savedWords.size?btn("reviewWords","Review saved words","secondary","saved"):"")+(entries.length?entries.join(""):'<p>Use the bookmark on a section or vocabulary entry to keep it here for review.</p>'+btn("mode","Browse vocabulary","primary","vocab")))
}
function meter(n,d){
  return '<div class="meter" role="progressbar" aria-label="Progress" aria-valuemax="'+d+'" aria-valuenow="'+n+'"><div style="width:'+n*100/d+'%"></div></div>'
}
function sidebar(){
  const n=state.done.length,d=lesson.sections.length
  return '<aside class="panel '+(menu?"expanded":"")+'"><div class="side-top"><div class="spread"><h3>In this lesson</h3><span class="count">'+n+' / '+d+'</span></div>'+meter(n,d)+'</div>'+
    btn("menu",'<span>'+ (section+1)+'. '+escapeHTML(lessonTranslation(lesson.sections[section].label))+'</span>'+icon("down",18),"menu-toggle","",'aria-expanded="'+menu+'"')+
    '<div class="path">'+lesson.sections.map((s,i)=>{
      const done=state.done.includes(i)
      return btn("section",'<span class="step">'+(done?icon("check",16):i+1)+'</span>'+escapeHTML(s.label),"step-row"+(i===section?" current":"")+(done?" done":""),i,(i===section?'aria-current="step" ':'')+(done?'aria-label="'+attr(s.label)+' completed"':''))
    }).join("")+'<div class="side-quiz">'+btn("mode",icon("award",22)+(state.quiz?.finished?"Quiz results":state.quiz?.results.length?"Resume quiz":"Lesson quiz"),"","quiz")+'</div></div></aside>'
}
let lookupNotes=loadLocal("lookup-notes",false)
function sectionPage(){
  const s=lesson.sections[section]
  const complete=state.done.includes(section),last=section===lesson.sections.length-1
  const families=sectionFamilyPrompts(lesson,s)
  return '<div class="columns">'+sidebar()+'<article class="panel lesson"><div class="heading"><h2 lang="'+attr(explanationLanguage)+'">'+escapeHTML(lessonTranslation(s.title))+'</h2>'+bookmark("s"+section,s.title)+'</div>'+
    s.blocks.map((b,i)=>'<div class="block '+b.type+'" id="block'+i+'"'+(b.text?' lang="'+attr(explanationLanguage)+'"':'')+'>'+blockHTML(b,i)+'</div>'+familyPromptGroup(families.filter(f=>f.index===i))).join("")+
    '<div class="actions">'+(section?btn("section","Previous","secondary",section-1):"")+
    btn("complete",icon("check",19)+(last?(state.quiz?.finished?"Finish & see results":"Finish & take quiz"):(complete?"Continue":"Mark complete & continue")),"primary")+'</div></article></div>'
}
function renderExample([ko,en,roles=[]],owner=lesson,id,speaker){
  const parts=ko.split(/\s+/).map((part,i)=>koreanTokens(escapeHTML(part),k=>{
    const key=exampleKey(k,ko,owner)
    return vocabulary.words.has(key)?noteWord(k,key,"word-"+id+"-"+i,roles[i]||"plain"):word(k,roles[i]||"plain")
  }))
  return '<div class="example"><div>'+(speaker?dialogueSpeakerLabel(speaker):"")+'<div class="korean">'+parts.join(" ")+'</div>'+sentenceMeaning(ko,en,id,owner)+guide(ko,owner)+'</div>'+listen(ko)+'</div>'
}
function roleTile([role,ko,en,art,label=role]){
  const img=art?'<img src="'+attr(art.includes("/")?art:"assets/"+art+".svg")+'" alt="">':""
  return speakBtn(ko, '<span class="role">'+escapeHTML(label)+'</span>'+img+'<span class="tile-word"><span lang="ko">'+escapeHTML(ko)+'</span>'+icon("sound",17)+'</span><span class="gloss">'+escapeHTML(en)+'</span>',"tile "+role)
}
function wordChoices(words,idx,i){
  return '<div class="chips">'+words.map(([name,en],j)=>btn("noun",'<span lang="ko">'+escapeHTML(name)+'</span> '+escapeHTML(en),idx===j?"on":"",i+"-"+j,'aria-pressed="'+(idx===j)+'"')).join("")+'</div>'
}
// Modern Hangul syllables are encoded in initial, vowel, final order.
function syllableLetters(k){
  const code=k.charCodeAt(0)-0xac00
  const first="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor(code/(21*28))]
  const vowel=hangulVowels[Math.floor(code/28)%21]
  const final="ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"[code%28-1]
  return final?[first,vowel,final]:[first,vowel]
}
function syllableDiagram(words,idx,i,readChunks){
  const [ko,en,reading,art]=words[idx]
  const hints=reading.split(" ")
  const blocks=[...ko].map((k,j)=>{
    const letters=syllableLetters(k)
    const parts=letters.map(c=>word(c)).join('<span>+</span>')
    if(readChunks){
      const vowel=letters[1]
      const placement="ㅘㅙㅚㅝㅞㅟㅢ".includes(vowel)?"Vowel below and to the right":"ㅗㅛㅜㅠㅡ".includes(vowel)?"Vowel below":"Vowel on the right"
      return '<div class="tile '+(j?"object":"subject")+'">'+chunkButton(k,placement,j,'<span class="reading" translate="no">'+escapeHTML(hints[j])+icon("sound",16)+'</span>',"syllable-chunk")+'<div class="letters-in-block">'+parts+'</div></div>'
    }
    return '<div class="tile '+(j?"object":"subject")+'"><span class="role">Block '+(j+1)+'</span>'+
      speakBtn(k,'<span class="writing" lang="ko">'+escapeHTML(k)+'</span><span class="reading" translate="no">'+escapeHTML(hints[j])+icon("sound",16)+'</span>',"syllable")+
      '<div class="letters-in-block">'+parts+'</div></div>'
  })
  return '<div class="diagram-row" aria-live="polite">'+blocks.join(icon("plus",23))+icon("equals",23)+
    roleTile(["whole",ko,en,art,"Word"])+'</div>'+wordChoices(words,idx,i)
}
function noteWord(k,key,id,tone=""){
  const attrs='lang="ko" data-lookup-key="'+attr(key)+'" data-tone="'+attr(tone)+'" id="'+attr(id)+'"'
  return lookupNotes?btn("previewWord",escapeHTML(k),"word lookup-word "+tone,key,attrs+' aria-haspopup="dialog"'):
    speakBtn(k,escapeHTML(k),"word "+tone,"Hear ",attrs)
}
function noteProse(b,i){
  let index=0
  return prose(b.text,true,k=>{
    const key=exampleKey(k,b.text,lesson)
    return vocabulary.words.has(key)?noteWord(k,key,"note-"+i+"-"+index++):word(k)
  })
}
function setNoteLookup(enabled){
  if(lookupNotes===enabled)return
  stopSound()
  lookupNotes=enabled
  persist("lookup-notes",enabled)
  for(const node of study.querySelectorAll("[data-lookup-key]")){
    node.outerHTML=noteWord(node.textContent,node.dataset.lookupKey,node.id,node.dataset.tone)
  }
  renderWordMode()
  translateView(study)
}
function renderWordMode(){
  const toggle=$("#word-mode")
  const tour=$("#tour-mode")
  if(tour){
    tour.innerHTML=tourModeLabel()
    tour.setAttribute("aria-pressed",String(lookupNotes))
  }
  toggle.innerHTML=icon(lookupNotes?"book":"sound",22)
  toggle.setAttribute("aria-label",lessonTranslation("Word lookup mode"))
  toggle.setAttribute("aria-pressed",String(lookupNotes))
  $("#word-mode-tip").textContent=lessonTranslation(lookupNotes?"Tap a word to look it up":"Tap a word to hear it")
}
let wordModeTipTimer
function toggleWordMode(){
  setNoteLookup(!lookupNotes)
  const dock=$("#word-mode").parentElement
  dock.classList.remove("tip-dismissed")
  dock.classList.add("show-tip")
  clearTimeout(wordModeTipTimer)
  wordModeTipTimer=setTimeout(()=>dock.classList.remove("show-tip"),1800)
}
function dismissWordModeTip(){
  const dock=$("#word-mode").parentElement
  dock.classList.remove("show-tip")
  dock.classList.add("tip-dismissed")
}
$("#word-mode").addEventListener("blur",dismissWordModeTip)
$("#word-mode").addEventListener("focus",e=>e.currentTarget.parentElement.classList.remove("tip-dismissed"))
$("#word-mode").addEventListener("pointerenter",e=>e.currentTarget.parentElement.classList.remove("tip-dismissed"))
document.addEventListener("keydown",e=>{if(e.key==="Escape")dismissWordModeTip()})

function blockHTML(b,i){
  if(b.text)b={...b,text:lessonTranslation(b.text),title:lessonTranslation(b.title)}
  let v=widgets.get(keyFor(i))
  switch(b.type){
    case "exchange":case "breakdown":case "practice":case "rules":case "soundOverview":case "soundSteps":case "ear":case "listeningQuiz":case "task":return courseBlock(b,i,v)
    case "text":return '<p>'+noteProse(b,i)+'</p>'
    case "subhead":return '<h3>'+prose(b.text)+'</h3>'
    case "tip":return icon("bulb",22)+'<p><strong>'+escapeHTML(b.title)+'</strong> '+noteProse(b,i)+'</p>'
    case "note":return '<details><summary>'+escapeHTML(b.title)+icon("down",18)+'</summary><p>'+noteProse(b,i)+'</p></details>'
    case "image":return '<figure><img src="'+attr(b.src)+'" alt="'+attr(b.alt)+'"><figcaption>'+prose(b.caption||"")+'</figcaption></figure>'
    case "examples":{
      const rows=b.rows.map((row,j)=>renderExample(row,lesson,"example-"+i+"-"+j,b.speakers?.[j])).join("")
      return b.speakers?conversationControls(b,i)+'<div class="conversation-turns">'+rows+'</div>':rows
    }
    case "patternPeek":case "bridge":case "repair":case "contrast":case "soundFocus":case "frame":return teachingBlock(b,i)
    case "composer":return hangulComposer.html(b)
    case "syllables":return syllableDiagram(b.words,v??0,i,b.readChunks)
    case "letters":return b.rows.map(([letter,ko,hint])=>
      '<div>'+word(letter)+speakBtn(ko,'<span lang="ko">'+escapeHTML(ko)+'</span>'+icon("sound",15),"text-btn")+
      '<small translate="no">'+escapeHTML(hint)+'</small></div>').join("")
    case "diagram":{
      const parts=v?b.swap.map(j=>b.parts[j]):b.parts
      const ko=parts.map(p=>p[1]).join(" ")+"."
      return '<div class="diagram-row">'+parts.map(roleTile).join(icon("plus",23))+'</div>'+
        '<div class="demo-actions">'+sentence(ko)+sentenceMeaning(ko,b.translation,"diagram-"+i,lesson)+
        (b.swap?btn("swap",icon("swap",18)+(v?"Reset order":"Swap order"),"text-btn",i,'aria-pressed="'+!!v+'"'):"")+'</div>'+
        (v?'<p class="swap-note" role="status">'+prose(b.note)+'</p>':"")+guide(ko)
    }
    case "forms":return '<table><thead><tr>'+b.head.map(t=>'<th>'+escapeHTML(t)+'</th>').join("")+'</tr></thead><tbody>'+
      b.rows.map(([role,a,x,c,y])=>'<tr class="'+role+'"><th><span class="role-chip">'+role+'</span></th><td>'+word(a,"particle")+word(x)+'</td><td>'+word(c,"particle")+word(y)+'</td></tr>').join("")+'</tbody></table>'
    case "attach":{
      let idx=v??0,k=b.words[idx][0]
      const final=syllableLetters(k.slice(-1)).length===3
      const forms=b.roles.map(([role,a,c])=>[role,k+(final?a:c)])
      return wordChoices(b.words,idx,i)+
      '<p>'+word(k)+(final?" ends in a consonant.":" ends in a vowel.")+'</p><div class="joined">'+forms.map(([role,form])=>'<div class="'+role+'"><span class="role">'+role+'</span>'+word(form)+'</div>').join("")+'</div>'+
      guide(forms.map(([,form])=>form).join(", "))
    }
    case "builder":{
      const selected=v??b.parts.map(p=>p[3])
      const phrase=b.parts.filter((_,j)=>selected[j]).map(p=>p[1]).join(" ")+"."
      const en=(!selected[0]&&b.implicit?b.implicit+" ":"")+b.english.filter(j=>selected[j]).map(j=>b.parts[j][2]).join(" ")+"."
      return '<div class="chips">'+b.parts.map(([role,k,en],j)=>b.core.includes(j)?"":btn("build",(selected[j]?icon("check",16):icon("plus",16))+role,selected[j]?"on":"",i+"-"+j,'aria-pressed="'+selected[j]+'"')).join("")+'</div>'+
      '<div class="chunks role-chunks">'+b.parts.map(([role,k,en],j)=>selected[j]?chunkButton(k,role,j,'<small>'+escapeHTML(lessonTranslation(en))+'</small>'):"").join("")+'</div>'+
      '<div class="demo-actions">'+sentence(phrase)+sentenceMeaning(phrase,en,"builder-"+i,lesson)+'</div>'+guide(phrase)
    }
    case "sounds":return '<table><thead><tr><th>Written</th><th>Spoken</th><th>Meaning</th></tr></thead><tbody>'+b.rows.map(([a,c,t])=>'<tr><td>'+word(a)+'</td><td>['+speakBtn(a,c,"word subject","Hear ",'lang="ko"')+']</td><td>'+escapeHTML(t)+'</td></tr>').join("")+'</tbody></table>'
    default:return ""
  }
}
function redrawWidget(i,selector){
  const block=$("#block"+i)
  block.innerHTML=blockHTML(getBlock(i),i)
  translateView(block)
  if(selector)block.querySelector(selector)?.focus({preventScroll:true})
}
function resetQuiz(ids=range(items.length)){
  state.quiz={ids,index:0,results:[],finished:false}
  picked=[];save()
}
const sameOrder=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function correctText(q){
  return q.solution || (q.tiles?q.order.map(i=>q.tiles[i]).join(" ")+".":q.options[q.answer])
}
// Translate whole labels before inserting counts so each language controls the word order.
function quizLabel(template,values){
  return escapeHTML(lessonTranslation(template).replace(/\{(\w+)\}/g,(_,key)=>values[key]))
}
function reviewPage(test){
  const wrong=test.results.filter(r=>!r.ok)
  const size=test.ids.length,score=size-wrong.length
  return '<section class="panel quiz-panel result"><img src="assets/saemi-icon.svg" width="80" height="80" alt="">'+
    tagline(size===items.length?"Lesson quiz":"Review round")+'<h2>'+quizLabel('{score} / {total} correct',{score,total:size})+'</h2><p>'+
    (wrong.length?"Read the explanations below, then try the ones you missed.":"You got every question right in this round.")+
    '</p><div class="chips">'+(wrong.length?btn("retry",quizLabel("Retry missed ({count})",{count:wrong.length}),"primary"):"")+btn("restart","Retake full quiz","secondary")+btn("mode","Back to lesson","secondary","lesson")+'</div>'+
    btn("library","Open course map","text-btn")+(state.best!==null?'<p class="small">Best full quiz score · '+state.best+' / '+items.length+'</p>':"")+
    '<h3>Review answers</h3>'+test.results.map((r,j)=>{
      const q=items[r.id]
      return '<details '+(r.ok?'':'open')+'><summary class="'+(r.ok?'right':'wrong')+'">'+icon(r.ok?'check':'close',18)+quizLabel('Question {number}',{number:j+1})+' · '+escapeHTML(lessonTranslation(q.category))+icon("down",16)+'</summary><p>'+prose(q.ask)+'</p>'+(q.line?'<p>'+prose(q.line)+'</p>':'')+
      (!r.ok?'<p>'+escapeHTML(lessonTranslation('Your answer ·'))+' '+prose(r.answer)+'</p>':'')+answerInfo(q)+'</details>'
    }).join("")+'</section>'
}
function answerInfo(q){
  const answer=correctText(q)
  return '<div class="correct-text">'+prose(answer)+(/[가-힣]/.test(answer)?listen(answer):"")+'</div>'+(/^[가-힣 ,.!?]+$/.test(answer)?guide(answer):"")+'<p>'+prose(q.why)+'</p>'
}
function quizPage(){
  const test=state.quiz
  if(test.finished)return reviewPage(test)
  const id=test.ids[test.index],q=items[id],n=test.ids.length,r=test.results[test.index]
  const canSubmit=q.tiles?picked.length>0:picked.length===1
  const promptAudio=!!r||q.audioBeforeAnswer!=="none"
  const questionNo=test.index+1
  return '<section class="panel quiz-panel"><div class="spread"><h2>Lesson quiz</h2><span class="count">'+questionNo+' / '+n+'</span></div>'+
    meter(test.results.length,n)+tagline(String.fromCharCode(65+q.group)+" · "+q.category)+
    '<h3>'+prose(q.ask,promptAudio)+'</h3>'+
    (q.line?'<div class="question-line">'+prose(q.line,promptAudio).replace("__",'<span class="blank" aria-label="blank"></span>')+(promptAudio&&!q.line.includes("__")?listen(q.line):"")+'</div>':"")+
    (q.tiles?tileChoices(q,r):singleChoices(q,r))+
    (r?'<div role="status" class="feedback '+(r.ok?"good":"oops")+'"><strong>'+icon(r.ok?"check":"close",21)+(r.ok?"Correct!":"Here’s the answer")+'</strong>'+answerInfo(q)+'</div>':"")+
    '<div class="actions">'+(test.index>0?btn("previousQ","Previous question","secondary"):"")+
    (r?btn("nextQ",questionNo===n?"See results":"Next question","primary"):btn("check","Check answer","primary","",canSubmit?"":"disabled"))+'</div></section>'
}
function singleChoices(q,r){
  return '<div class="options">'+q.options.map((opt,j)=>{
    const selected=r?r.picked[0]===j:picked[0]===j
    const status=r?(j===q.answer?" correct":selected?" incorrect":""):(selected?" selected":"")
    return '<div class="choice'+status+'">'+btn("pick",'<span class="radio">'+(r&&j===q.answer?icon("check",18):r&&selected?icon("close",18):String.fromCharCode(65+j))+'</span><span>'+escapeHTML(grammarHanja[opt]?grammarText(opt):opt)+'</span>',"",j,'aria-pressed="'+selected+'" '+(r?"disabled":""))+
      ((r||!q.audioBeforeAnswer)&&/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(opt)?listen(opt.replace(/[\[\]]/g,"")):"")+'</div>'
  }).join("")+'</div>'
}
function tileChoices(q,r){
  const used=r?r.picked:picked
  const entry=(i,chosen)=>'<div class="piece">'+btn(chosen?"unpick":"pick",'<span lang="ko">'+escapeHTML(q.tiles[i])+'</span>',"",i,r?"disabled":"")+(r?listen(q.tiles[i],16):"")+'</div>'
  return '<p class="small">Tap tiles in order. Tap a chosen tile to remove it.</p><div class="slot">'+(used.length?used.map(i=>entry(i,true)).join(""):'<span>Your sentence</span>')+'</div><div class="tray">'+range(q.tiles.length).filter(i=>!used.includes(i)).map(i=>entry(i,false)).join("")+'</div>'
}
function quizStep(scroll=false){
  stopSound()
  const box=study.querySelector(".quiz-panel")
  if(box){box.outerHTML=quizPage();translateView(study)}
  if(scroll)jump()
}
function quizAction(action,index){
  const test=state.quiz,id=test.ids[test.index],q=items[id]
  const answered=!!test.results[test.index]
  if(action==="restart")resetQuiz()
  else if(action==="retry")resetQuiz(test.results.filter(x=>!x.ok).map(x=>x.id))
  else if(action==="previousQ"){test.index=Math.max(0,test.index-1);picked=[]}
  else if(action==="nextQ"&&answered){
    if(test.index===test.ids.length-1){
      test.finished=true
      if(test.ids.length===items.length)state.best=Math.max(state.best||0,test.results.filter(x=>x.ok).length)
    }else test.index++
    picked=[]
  }else if(!answered&&action==="pick"){
    picked=q.tiles?[...picked,index]:[index]
  }else if(!answered&&action==="unpick"){picked=picked.filter(i=>i!==index)}
  else if(!answered&&action==="check"&&picked.length){
    const ok=q.tiles?sameOrder(q.order,picked):picked[0]===q.answer
    const answer=q.tiles?picked.map(i=>q.tiles[i]).join(" "):q.options[picked[0]]
    test.results.push({id,ok,picked,answer})
  }
  save();quizStep(["previousQ","nextQ","retry","restart"].includes(action))
  if(action==="check"){
    study.querySelector(".feedback")?.scrollIntoView({block:"nearest"})
    study.querySelector('[data-action="nextQ"]')?.focus({preventScroll:true})
  }
  if(action==="pick"||action==="unpick"){
    const other=action==="pick"&&q.tiles?"unpick":"pick"
    study.querySelector('[data-action="'+other+'"][data-value="'+index+'"]')?.focus({preventScroll:true})
  }
}
function grammarNotes(l){
  const terms=l.grammarTerms||lessonGrammar[l.id]||[]
  if(!terms.length)return ""
  return '<h3>Grammar terms · 문법(文法)</h3><div class="grammar-notes">'+terms.map(k=>{
    const href="https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord="+encodeURIComponent(k)+"&nation=eng"
    return '<div>'+word(k)+' <span lang="ko">'+escapeHTML(grammarHanja[k])+'</span> · '+
      '<a href="'+attr(href)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(lessonTranslation(grammarGloss[k]))+' ↗</a></div>'
  }).join("")+'</div>'
}
function sources(){
  const refs=[...(lesson.sources||[])]
  for(const ref of vocabularySources(lesson))if(!refs.some(r=>r[2]===ref[2]))refs.push(ref)
  const institute="National Institute of Korean Language"
  if(!refs.some(r=>r[2].includes("regltn_code=0002")))refs.push([institute,"Standard pronunciation rules, Part 2","https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"])
  if(lesson.id==="particles")refs.push([institute,"Pronunciation of 열심히","https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=8377&mn_id="])
  modal("Lesson notes",'<p>새미 · '+escapeHTML(unitName(lesson))+'</p><p>Your bookmarks and quiz progress stay in this browser when it allows local storage. They are separate for each lesson and each site address.</p>'+
    grammarNotes(lesson)+
    (refs.length?'<h3>References</h3>'+refs.map(([author,title,url])=>'<p><a rel="noopener noreferrer" target="_blank" href="'+attr(url)+'">'+escapeHTML(title)+'</a><br><span class="small">'+escapeHTML(author)+'</span></p>').join(""):"")+
    '<p class="small">Rubik by Hubert &amp; Fischer · <a href="assets/OFL.txt" target="_blank" rel="noopener">SIL Open Font License</a></p>')
}
const quizActions=new Set(["pick","unpick","check","previousQ","nextQ","retry","restart"])
const progressActions=new Set([...quizActions,"mark","rateCard","complete","home","allRules","section","mode","importProgress"])

// Read, change and write under one shared lock so two tabs cannot save stale copies.
function withLatestProgress(control,apply){
  function update(){
    if(!control.isConnected)return
    const latest=loadLocal(idKey(),state)
    const quizChanged=mode==="quiz"&&JSON.stringify(latest.quiz)!==JSON.stringify(state.quiz)
    state=latest
    if(quizChanged){
      picked=[]
      render()
      if(quizActions.has(control.dataset.action)){
        notify("Your quiz was updated in another tab.")
        return
      }
    }
    apply()
  }
  if(!navigator.locks)return update()
  let acquired=false
  return navigator.locks.request("saemi-lesson-progress",()=>{
    acquired=true
    update()
  }).catch(error=>{
    // Some private or file contexts expose locks but deny access to them.
    if(!acquired&&error.name==="SecurityError")return update()
    throw error
  })
}
document.addEventListener("click",event=>{
  const el=event.target.closest("button[data-action]")
  if(!event.target.closest(".relative"))soundPanel(false)
  if(!event.target.closest("#appearance"))appearance.panel(false)
  if(!el){if(event.target===$("#dialog")&&!event.target.closest(".heading")){
    const rect=event.target.getBoundingClientRect()
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)event.target.close()
  }return}
  if(progressActions.has(el.dataset.action))withLatestProgress(el,()=>handleAction(el))
  else handleAction(el)
})
function handleAction(el){
  const {action,value=''}=el.dataset
  const n=Number(value), [i,j]=value.split("-").map(Number)
  if(action==="rolePlay"){dialoguePractice.open(exchangeRows(getBlock(n)));return}
  if(action.startsWith("dialogue")){dialoguePractice.act(action,el);return}
  if(action==="rule"){showRule(value);return}
  if(action==="say"){playKorean(value,el);return}
  if(["mode","section","close","openLesson"].includes(action))$("#dialog").close()
  switch(action){
    case "openPattern":{
      const b=getBlock(n)
      modal(lessonTranslation(b.label),'<p lang="ko">'+escapeHTML(b.formula)+'</p><p>'+prose(b.note)+'</p>')
      break
    }
    case "registerNote":showRegister(getBlock(n));break
    case "compareLanguage":persist("compare-language",value.split("-")[1]);redrawWidget(i,'[data-value="'+value+'"]');break
    case "drawStrokes":hangulComposer.draw(el.closest(".composer"));break
    case "dismiss":$("#status").classList.remove("show");break
    case "home":view("lesson",0,true);break
    case "allRules":{
      $("#dialog").close()
      if(lesson.id!=="sound-lab")start("sound-lab")
      view("lesson",lesson.sections.findIndex(s=>s.blocks.some(b=>b.type==="rules")))
      openRule(value)
      break
    }
    case "progressLinks":showProgressLinks();break
    case "copyProgress":copyProgressLink();break
    case "importProgress":importProgress();break
    case "library":courseIndex();break
    case "exercise":exerciseAction(value);break
    case "playExchange":playExchange(value==="tour"?tourTurns():exchangeRows(getBlock(n)),el);break
    case "listenOnly":$("#status").classList.remove("show");playKorean(el.dataset.clip,el);break
    case "recordings":settings.recordings=settings.recordings===false;persist("audio",settings);stopSound();renderSound();break
    case "guides":
      settings.guides=!settings.guides;persist("audio",settings);renderSound()
      document.querySelectorAll(".reading-guide").forEach(d=>d.open=settings.guides)
      break
    case "openLesson":start(value);jump(true);break
    case "mode":if(value==="vocab")resetVocabulary();view(value,section,true);break
    case "wordTab":resetVocabulary(value);view("vocab",section,true);break
    case "toggleWordMode":toggleWordMode();break
    case "previewWord":stopSound();previewWord(el);break
    case "exploreWord":{
      const trigger=document.getElementById(value)
      $("#dialog").close()
      if(trigger)followWord("wordPage",trigger.dataset.value,trigger)
      break
    }
    case "wordPage":case "family":followWord(action,value,el);break
    case "reviewWords":case "reviewFace":case "revealCard":case "rateCard":wordReview.act(action,value);break
    case "wordBack":backToWords();break
    case "menu":menu=!menu;el.setAttribute("aria-expanded",menu);el.closest("aside").classList.toggle("expanded",menu);break
    case "section":view("lesson",n);break
    case "complete":
      if(!state.done.includes(section))state.done.push(section)
      save()
      if(section===lesson.sections.length-1)view("quiz",section,true)
      else view("lesson",section+1)
      break
    case "mark":{
      const on=el.getAttribute("aria-pressed")==="true"
      if(value.startsWith("v:")){
        refreshSavedWords()
        setWordSaved(value.slice(2),!on)
      }else{
        state.marked=state.marked.filter(k=>k!==value)
        if(!on)state.marked.push(value)
      }
      save()
      const dialogOpen=$("#dialog").open
      const scroll=$("#dialog").scrollTop
      const top=scrollY
      refreshSavedWords()
      const previewTrigger=document.getElementById($("#dialog [data-action=exploreWord]")?.dataset.value)
      if(mode==="vocab"&&previewTrigger){
        for(const mark of study.querySelectorAll('[data-action="mark"]')){
          if(mark.dataset.value===value)mark.outerHTML=bookmark(value,vocabulary.words.get(value.slice(2)).ko)
        }
      }else if(mode==="vocab")renderWords()
      else if(mode==="lesson")study.querySelector(".heading .mark").outerHTML=bookmark("s"+section,lesson.sections[section].title)
      $("#saved").innerHTML=icon("bookmark",23)+(state.marked.length||savedWords.size?'<span class="pin"></span>':'')
      if(dialogOpen){
        if(previewTrigger)previewWord(previewTrigger)
        else savedModal()
        $("#dialog").scrollTop=scroll
      }
      else {window.scrollTo(0,top);notify(on?"Bookmark removed":"Saved for review")}
      document.querySelector((dialogOpen?"dialog ":"#study ")+'[data-action="mark"][data-value="'+value+'"]')?.focus({preventScroll:true})
      break
    }
    case "savedWord":{
      $("#dialog").close()
      followWord("wordPage",value,$("#saved"))
      break
    }
    case "saved":savedModal();break
    case "swap":stopSound();widgets.set(keyFor(i),!widgets.get(keyFor(i)));redrawWidget(i,'[data-action="swap"]');break
    case "noun":{
      widgets.set(keyFor(i),j)
      const selector='[data-value="'+value+'"]'
      redrawWidget(i,selector)
      playKorean(getBlock(i).words[j][0],$("#block"+i).querySelector(selector));break
    }
    case "build":{
      stopSound()
      const parts=widgets.get(keyFor(i))??getBlock(i).parts.map(p=>p[3])
      parts[j]=!parts[j];widgets.set(keyFor(i),parts);redrawWidget(i,'[data-value="'+value+'"]');break
    }
    case "moreWords":wordLimit+=wordBatchSize;renderWords(true);break
    case "filter":category=value;wordLimit=wordBatchSize;render();break
    case "appearance":appearance.panel($("#themePanel").hidden);break
    case "theme":appearance.choose(value);break
    case "audio":soundPanel($("#soundPanel").hidden);break
    case "tourAudio":
      $("#audio").focus()
      $("#audio").scrollIntoView({block:"nearest"})
      soundPanel(true)
      break
    case "rate":settings.rate=n;persist("audio",settings);renderSound();break
    case "help":soundPanel(false);audioHelp();break
    case "about":sources();break
    case "close":stopSound();break
    case "pick":case "unpick":case "check":case "previousQ":case "nextQ":case "retry":case "restart":quizAction(action,n);break
  }
}
document.addEventListener("input",e=>{if(e.target.id==="search"){query=e.target.value;wordLimit=wordBatchSize;renderWords()}})
document.addEventListener("change",e=>{
  if(e.target.id==="lesson-language"&&Object.hasOwn(lessonLocales,e.target.value)){
    explanationLanguage=e.target.value
    persist("explanation-language",explanationLanguage)
    renderSiteLanguage()
    renderSound()
    appearance.render()
    const expanded=[...study.querySelectorAll("details")].map(el=>el.open)
    render()
    study.querySelectorAll("details").forEach((el,i)=>el.open=expanded[i])
    $("#lesson-language").focus({preventScroll:true})
    return
  }
  if(e.target.matches("[data-criterion]")){
    const input=e.target,checked=input.checked
    withLatestProgress(input,()=>{
      state.criteria??={}
      state.criteria[input.dataset.criterion]=checked
      save()
    })
  }
  if(e.target.id==="voice"){settings.voice=e.target.value;persist("audio",settings)}})
document.addEventListener("focusin",e=>{
  if(!e.target.closest("#appearance"))appearance.panel(false)
})
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return
  if(!$("#themePanel").hidden){appearance.panel(false);$("#theme").focus();return}
  stopSound();soundPanel(false);$("#status").classList.remove("show")
})
window.addEventListener("pagehide",stopSound)
let aboutNavigationReady=false
let beforeAbout="lesson"
function routeAbout(){
  if(location.hash==="#about"){
    if(mode!=="about")beforeAbout=mode
    view("about",section,true)
  }else if(mode==="about"){
    mode=beforeAbout;render();jump(true)
  }
}
renderSiteLanguage()
start(loadLocal("last",""),false)

aboutNavigationReady=true
window.addEventListener("hashchange",routeAbout)
routeAbout()
window.addEventListener("hashchange",previewProgress)
previewProgress()
