// Review dates use local calendar days. Keep the deck separate from lesson scores.
const wordReview=(()=>{
  const intervals=[0,1,3,7,14,30],storage="word-review-v1"
  let queue=[],face="read",source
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
  function open(which){
    source=which;queue=keys()
    if(!queue.length){modal("Word review",'<p>'+text("You’re caught up. Save a new word or review a lesson to add cards.","今天的复习完成了。收藏新词或复习一课，就能加入更多卡片。")+'</p>');return}
    modal("Word review",'<p>'+text("Choose what you want to recall.","选择你想练习的方向。")+'</p><div class="actions">'+
      [["read","Korean → meaning","看韩语，说词义"],["produce","Meaning → Korean","看词义，说韩语"],["hear","Listen → meaning","听韩语，说词义"]].map(([id,en,zh])=>btn("reviewFace",text(en,zh),"secondary",id)).join("")+'</div>')
  }
  function card(reveal=false){
    stopSound()
    const entry=vocabulary.words.get(queue[0])
    if(!entry){modal("Word review","<p>Review complete.</p>"+btn("close","Done","primary"));return}
    const cue=face==="produce"?escapeHTML(wordMeaning(entry)):face==="hear"?btn("listenOnly",icon("sound")+text("Listen to the word","听单词"),"secondary","","data-clip=\""+attr(entry.ko)+"\""):wordSound(entry)
    const hint=!reveal&&entry.hanja?'<details><summary>'+text("Hanja hint","汉字提示")+icon("down",16)+'</summary>'+wordForm(entry)+'</details>':""
    modal("Word review",'<p>'+escapeHTML(lessonTranslation("Cards left: {n}").replace("{n}",queue.length))+'</p>'+cue+hint+
      (reveal?'<div class="form-line">'+wordSound(entry)+wordForm(entry)+' <strong>'+escapeHTML(wordMeaning(entry))+'</strong></div>'+guide(entry.ko)+
        btn("rateCard","Practice again","secondary","again")+btn("rateCard","Got it","primary","known"):
        btn("revealCard",face==="produce"?text("Check the Korean","核对韩语"):"Show meaning","primary")))
    $("#dialog [data-action="+(reveal?"rateCard":"revealCard")+"]").focus()
  }
  function act(action,value){
    if(action==="reviewWords")return open(value)
    if(action==="reviewFace"){face=value;return card()}
    if(action==="revealCard")return card(true)
    const key=queue.shift()
    if(!key)return
    const deck=read(),again=value==="again"
    const prior=deck[key],day=today()
    if(again)deck[key]=[0,day]
    else if(!prior||dueDay(prior)<=day)deck[key]=[Math.min((prior?.[0]||0)+1,intervals.length-1),day]
    persist(storage,deck)
    if(again)queue.push(key)
    card()
  }
  return {act,storage,validate,merged,snapshot:()=>Object.entries(read()).map(([key,[level,day]])=>[key,level,day])}
})()
