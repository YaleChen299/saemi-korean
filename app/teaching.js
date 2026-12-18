// Ungraded scaffolds share the lesson vocabulary, pronunciation and language settings.
function teachingBlock(b,i){
  const details=(title,content)=>'<details><summary>'+escapeHTML(lessonTranslation(title))+icon("down",16)+'</summary>'+content+'</details>'
  switch(b.type){
    case "bridge":{
      const next=library[library.indexOf(lesson)+1]
      return '<p>'+noteProse(b,i)+'</p>'+(b.next?(next?btn("openLesson",unitName(next)+" · "+escapeHTML(lessonDisplayTitle(next)),"text-btn",next.id):btn("mode","Vocabulary","text-btn","vocab")):"")
    }
    case "patternPeek":return btn("openPattern",escapeHTML(lessonTranslation(b.label))+icon("book",15),"text-btn",i,'aria-haspopup="dialog"')
    case "repair":return '<p>'+prose(b.ask)+'</p>'+details("Check your phrasing",'<p>'+word(b.answer)+'</p><p>'+prose(b.why)+'</p>')
    case "frame":return details("Need a sentence starter?",'<p lang="ko">'+escapeHTML(b.line)+'</p><p>'+prose(b.prompt)+'</p>')
    case "soundFocus":return '<p>'+lessonTranslation("Read aloud before you listen.")+'</p><p lang="ko">'+b.words.map(escapeHTML).join(" · ")+'</p>'+
      details("Check the sounds",b.words.map(k=>'<div class="rule-sample">'+word(k)+guideLine(k,true,true)+listen(k)+'</div>').join("")+(b.note?'<p>'+prose(b.note)+'</p>':""))
    case "contrast":{
      const mode=loadLocal("compare-language","off")
      const labels={off:"Hide comparison",chinese:"Compare Chinese",japanese:"Compare Japanese"}
      return '<div class="chips">'+Object.entries(labels).map(([key,title])=>btn("compareLanguage",escapeHTML(lessonTranslation(title)),key===mode?"on":"",i+"-"+key,'aria-pressed="'+(key===mode)+'"')).join("")+'</div>'+
        (mode==="chinese"||mode==="japanese"?'<p>'+prose(b[mode])+'</p>':"")
    }
  }
}

function exchangeRows(block){
  return block.speakers?block.rows.map(([ko,en],i)=>[block.speakers[i],ko,en]):block.rows
}
// Reuse the two names learners meet in the Intro for anonymous A/B turns.
function dialogueSpeakerName(role){
  if(role==="A")return "유나 (A)"
  if(role==="B")return "민준 (B)"
  return lessonTranslation(role)
}
// Cells in the four-column portrait sheet, shared by both explanation languages.
const speakerPortraits=new Map([
  ["유나",0],["A",0],["민준",1],["B",1],["Customer",2],["Barista",3],
  ["Lost-property clerk",4],["Bag owner",5],["Visitor",6],["Gallery attendant",7]
])
function dialogueSpeakerLabel(role){
  const punctuation=explanationLanguage==="zh-Hans"?"：":":"
  const cell=speakerPortraits.get(role)
  const portrait=cell===undefined?icon("person",16):
    '<span aria-hidden="true" class="speaker-portrait" style="background-position:'+((cell%4)*100/3)+'% '+(cell<4?0:100)+'%"></span>'
  return '<strong class="dialogue-speaker">'+portrait+'<span>'+escapeHTML(dialogueSpeakerName(role))+punctuation+'</span></strong>'
}
function conversationControls(block,index){
  const playback=block.rows.length>1
    ? btn("playExchange",icon("play",16)+"Play all","secondary compact",index,'aria-pressed="false"')+btn("rolePlay","Speaking practice","text-btn",index)
    : ""
  return '<div class="conversation-controls">'+registerControl(block,index)+playback+'</div>'
}
function registerControl(block,index){
  if(!block.register)return ""
  return btn("registerNote",escapeHTML(block.register.level),"root-link",index,'aria-haspopup="dialog"')
}
function showRegister(block){
  if(!block.register)return
  const {level,note,casual}=block.register
  const t=text=>escapeHTML(lessonTranslation(text))
  let comparison=""
  if(casual){
    const [row,line]=casual
    const original=block.rows[row][block.type==="examples"?0:1]
    comparison='<p><b>'+t("In the dialogue")+'</b><br>'+word(original)+'</p>'+
      '<p><b>'+t("With a close friend · 해체")+'</b><br>'+word(line)+'</p>'
  }
  modal("Speech level",'<h3 lang="ko">'+escapeHTML(level)+'</h3><p>'+t("해요체 is everyday polite speech. 해요 is the polite conversational form of 하다 (to do), and 체 (體) means style. The ending shows how you address your listener.")+'</p>'+
    '<p>'+prose(note)+'</p>'+comparison+'<details><summary>'+t("The six speech levels")+' '+icon("down",16)+'</summary><p>'+
    t("A common modern classification has six styles. The dialogues mainly use 해요체 (everyday polite). Unit 18 also uses 하십시오체 (formal polite). 해체 is the casual style you hear between close friends who use 반말 together.")+'</p><p>'+
    t("The other three are 해라체 (plain style, also common in writing), 하게체 (a traditional familiar style) and 하오체 (a traditional semi-formal style).")+'</p></details>')
}
// A chunk can be a syllable in a word or a phrase in a sentence.
function chunkButton(phrase,label,index,detail="",style=""){
  const caption=lessonTranslation(label)
  return speakBtn(phrase,'<small>'+escapeHTML(caption)+'</small><span lang="ko">'+escapeHTML(phrase)+'</span>'+detail,
    "chunk chunk-"+index%3+" "+style,caption+" · ")
}
function chunkReader(block){
  if(!block.chunks)return ""
  const words=block.line.split(" ")
  let offset=0
  return '<div class="phrase-wall">'+block.chunks.map(([role,count],i)=>{
    const group=words.slice(offset,offset+count)
    const phrase=group.join(" ")
    const cells=group.map((w,j)=>'<div>'+word(w.replace(/[,.?!]/g,""))+
      '<div class="meaning">'+prose(block.parts[offset+j])+'</div></div>').join("")
    offset+=count
    return '<div class="phrase-group" style="--words:'+count+'"><details><summary><span><small>'+
      escapeHTML(lessonTranslation(role))+'</small><strong lang="ko">'+escapeHTML(phrase)+'</strong></span>'+icon("down",16)+
      '</summary><div class="phrase-words">'+cells+'</div></details>'+listen(phrase)+'</div>'
  }).join("")+'</div>'
}
