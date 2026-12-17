// Ungraded scaffolds share the lesson vocabulary, pronunciation and language settings.
function teachingBlock(b,i){
  const details=(title,content)=>'<details><summary>'+escapeHTML(lessonTranslation(title))+icon("down",16)+'</summary>'+content+'</details>'
  switch(b.type){
    case "bridge":{
      const next=library[library.indexOf(lesson)+1]
      return '<p>'+prose(b.text)+'</p>'+(b.next?(next?btn("openLesson",unitName(next)+" · "+escapeHTML(lessonDisplayTitle(next)),"text-btn",next.id):btn("mode","Vocabulary","text-btn","vocab")):"")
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
function registerControl(block){
  const formal=exchangeRows(block).some(([,ko])=>/니다[.!?]?|니까[?]/.test(ko))
  return btn("registerNote",formal?"해요체 · 하십시오체":"해요체","root-link",formal?"mixed":"polite")
}
function showRegister(mode){
  modal("Speech level",'<p>'+prose("The 요 ending lets classmates or strangers speak politely in an everyday conversation.")+'</p>'+
    (mode==="mixed"?'<p>'+prose("You may also hear a formal expression such as 감사합니다 in an otherwise everyday conversation.")+'</p>':"")+
    '<p>'+prose("In 계세요, 시 also shows respect for the person being discussed. Decide who is listening and whom you are describing separately.")+'</p>')
}
function chunkReader(block){
  if(!block.chunks)return ""
  const words=block.line.split(" ")
  let offset=0
  return '<div class="chunks role-chunks">'+block.chunks.map(([role,count],i)=>{
    const phrase=words.slice(offset,offset+count).join(" ")
    offset+=count
    return speakBtn(phrase,'<small>'+escapeHTML(lessonTranslation(role))+'</small><span lang="ko">'+escapeHTML(phrase)+'</span>',"chunk chunk-"+i%3)
  }).join("")+'</div>'
}
