// Review dates use local calendar days. Keep the deck separate from lesson scores.
const wordReview=(()=>{
  const intervals=[0,1,3,7,14,30],storage="word-review-v1"
  let queue=[],face="read",source,total=0
  function today(){
    const d=new Date()
    return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
  }
  const read=()=>loadLocal(storage,{})
  function validate(rows){
    if(!Array.isArray(rows)||rows.length>vocabulary.words.size)throw Error("Invalid review schedule")
    const seen=new Set()
    for(const row of rows){
      if(!Array.isArray(row)||row.length!==3)throw Error("Invalid review card")
      const [key,level,day]=row
      if(!vocabulary.words.has(key)||seen.has(key)||!Number.isInteger(level)||level<0||level>=intervals.length||!Number.isInteger(day)||day<0||day>200000)throw Error("Invalid review date")
      seen.add(key)
    }
    return rows
  }
  function merged(rows){
    const deck=read()
    for(const [key,level,day] of rows)if(!deck[key]||deck[key][1]<=day)deck[key]=[level,day]
    return JSON.stringify(deck)
  }
  const text=(en,zh)=>escapeHTML(explanationLanguage==="zh-Hans"?zh:en)
  const dueDay=([level,day])=>day+intervals[level]
  function keys(){
    refreshSavedWords()
    if(source==="lesson")return [...new Set(vocabulary.byLesson.get(lesson.id).map(r=>r.entry.key))]
    if(source==="saved")return [...savedWords]
    const deck=read(),due=Object.keys(deck).filter(k=>vocabulary.words.has(k)&&dueDay(deck[k])<=today())
    return due.sort((a,b)=>dueDay(deck[a])-dueDay(deck[b])).concat([...savedWords].filter(k=>!deck[k])).slice(0,10)
  }
  const faces={
    read:["Korean → meaning","看韩语，想词义","Read the word aloud and recall its meaning.","先读出韩语，再想想它是什么意思。"],
    produce:["Meaning → Korean","看词义，说韩语","Say the word in Korean. You can also type your answer.","先试着用韩语说出来，也可以写在下面。"],
    hear:["Listen → Korean","听写单词","Play the word. Write what you hear and recall its meaning.","听一遍，试着写出听到的韩语，再想想它的意思。"]
  }
  function launchers(){
    return '<section class="review-launchers"><h3>'+icon("cards",20)+text("Flashcards","单词卡")+'</h3><div>'+
      btn("reviewWords",icon("clock",17)+text("Daily review","今日复习"),"primary compact","due")+
      btn("reviewWords",icon("bookmark",17)+text("Saved words","收藏的单词"),"secondary","saved")+
      btn("reviewWords",icon("book",17)+text("This lesson","本课单词"),"secondary","lesson")+'</div></section>'
  }
  function open(which){
    stopSound()
    source=which;queue=keys();total=queue.length
    if(!total){
      const empty=source==="saved"?text("Save a word with the bookmark beside its entry, then come back here.","点词条旁的书签就能收藏单词，再回这里复习。"):
        text("You’re caught up. New bookmarks and cards due for review will appear here.","今天的复习已完成。以后新收藏的词和该复习的词都会出现在这里。")
      modal("Word review",'<div class="review-deck"><p>'+empty+'</p>'+btn("reviewWords",text("Practise this lesson","练习本课单词"),"secondary","lesson")+'</div>')
      return
    }
    const title=source==="due"?text("Daily review","今日复习"):source==="lesson"?text("This lesson","本课单词"):text("Saved words","收藏的单词")
    modal("Word review",'<div class="review-deck"><p class="deck-meta">'+title+' · '+text(total+(total===1?" card":" cards"),total+" 张卡片")+'</p><div class="review-modes">'+
      Object.entries(faces).map(([id,[en,zh,desc,cn]])=>btn("reviewFace",icon(id==="hear"?"headphones":id==="read"?"book":"cards",21)+'<span><strong>'+text(en,zh)+'</strong><small>'+text(desc,cn)+'</small></span>',"review-mode",id)).join("")+'</div></div>')
  }
  function nextKnown(prior,day){
    return !prior||dueDay(prior)<=day?[Math.min((prior?.[0]||0)+1,intervals.length-1),day]:prior
  }
  function card(reveal=false){
    stopSound()
    const entry=vocabulary.words.get(queue[0])
    if(!entry){
      modal("Word review",'<div class="review-deck"><h3>'+text("Review complete","复习完成")+'</h3><p>'+text("Cards reviewed: "+total,"已复习 "+total+" 张卡片。")+'</p>'+btn("close",text("Done","完成"),"primary")+'</div>')
      return
    }
    const [en,zh,desc,cn]=faces[face],meaning=escapeHTML(wordMeaning(entry))
    const written=reveal?($("#review-response")?.value||"").trim():""
    const meta='<div class="deck-meta"><span>'+text(en,zh)+'</span><span>'+text((total-queue.length+1)+" of "+total,"第 "+(total-queue.length+1)+" 张，共 "+total+" 张")+'</span></div>'
    const sound=wordSound(entry)
    let contents,controls
    if(reveal){
      const reading=pronunciation(entry.ko,localRow(entry)?.l||entry.occurrences[0]?.l).sound
      contents='<div class="recall-answer">'+sound+'<span class="card-reading" lang="ko">['+escapeHTML(reading)+']</span>'+wordForm(entry)+
        '<strong class="card-definition">'+meaning+'</strong></div>'+
        (written?'<div class="recall-response"><small>'+text("Your response","你的回答")+'</small><div lang="ko" translate="no">'+escapeHTML(written)+'</div></div>':"")
      const day=today(),days=dueDay(nextKnown(read()[entry.key],day))-day
      controls='<div class="card-ratings">'+btn("rateCard",text("Practice again","再练一次")+'<small>'+text("This session","本轮再看")+'</small>',"secondary","again")+
        btn("rateCard",text("Got it","记住了")+'<small>'+text(days===1?"Tomorrow":"In "+days+" days",days===1?"明天复习":days+" 天后复习")+'</small>',"primary","known")+'</div>'
    }else{
      const cue=face==="produce"?'<strong class="recall-gloss">'+meaning+'</strong>':face==="read"?sound:
        btn("listenOnly",icon("sound",22)+text("Play word","播放单词"),"secondary","","data-clip=\""+attr(entry.ko)+"\"")
      contents='<div class="recall-cue">'+cue+'</div><p>'+text(desc,cn)+'</p>'+
        (face==="read"?"":'<label class="recall-input">'+text("Your answer in Korean (optional)","写下韩语（选填）")+'<input id="review-response" lang="ko" maxlength="180" autocomplete="off" spellcheck="false"></label>')+
        (entry.hanja?'<details class="recall-hint"><summary>'+text("Hanja hint","汉字提示")+icon("down",16)+'</summary><span>'+escapeHTML(entry.hanja)+'</span></details>':"")
      controls=btn("revealCard",text("Reveal answer","查看答案"),"primary reveal-card")
    }
    modal("Word review",'<div class="review-deck"><div class="review-progress">'+meta+meter(total-queue.length,total)+'</div><div class="recall-card">'+contents+'</div>'+controls+'</div>')
    const target=reveal?'[data-action=rateCard]':face==="hear"?'[data-action=listenOnly]':face==="produce"?'#review-response':'[data-action=revealCard]'
    $("#dialog "+target).focus({preventScroll:true})
  }
  function act(action,value){
    if(action==="reviewWords")return open(value)
    if(action==="reviewFace"){face=value;return card()}
    if(action==="revealCard")return card(true)
    const key=queue.shift()
    if(!key)return
    const deck=read(),again=value==="again",day=today()
    deck[key]=again?[0,day]:nextKnown(deck[key],day)
    persist(storage,deck)
    if(again)queue.push(key)
    card()
  }
  return {act,launchers,storage,validate,merged,snapshot:()=>Object.entries(read()).map(([key,[level,day]])=>[key,level,day])}
})()
