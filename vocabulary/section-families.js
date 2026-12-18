// Read the material learners can see before attempting an exercise or opening a disclosure.
function sectionFamilyExamples(block,owner){
  switch(block.type){
    case "exchange":return [...(owner.scene||[]).map(row=>row[1]),...block.rows.map(row=>row[1])]
    case "examples":case "sounds":case "soundSteps":return block.rows.map(row=>row[0])
    case "syllables":case "attach":return block.words.map(row=>row[0])
    case "diagram":return block.parts.map(row=>row[1])
    case "builder":return block.parts.filter(row=>row[3]).map(row=>row[1])
    case "forms":return block.rows.flatMap(row=>[row[2],row[4]])
    case "breakdown":return [block.line]
    case "soundFocus":return block.words
    case "repair":return [lessonTranslation(block.ask,owner)]
    case "task":return [lessonTranslation(block.prompt,owner)]
    case "image":return [lessonTranslation(block.caption||"",owner)]
    case "subhead":case "text":case "tip":case "bridge":return [lessonTranslation(block.text,owner)]
    default:return []
  }
}

// Inflections and contrasts explicitly taught by the authored questions.
const familyCues={
  "닫다":["닫아요","닫혀요","닫히다"],"김밥":["김밥을"],
  "맛있다":["맛있어요"],"들어가다":["들어가도"],"연락":["연락드릴게요"],
  "한 번":["한번"]
}
// Some searchable entries are particle combinations, polite forms or whole phrases.
// They remain available in the dictionary; a lexical family question uses headwords.
const familyGrammarForms=new Set(["저는","저도","제가","저의","제","뭐예요","갈게요","주세요","아니에요","어때요","어떤","안녕하세요","감사합니다","만나서 반가워요","할 수 있다"])
// Plan in course order so opening a deep link or revisiting a lesson gives the same questions.
const familyPlans=new Map()
function sectionFamilyPrompts(owner,section){
  if(!familyPlans.has(explanationLanguage)){
    const plan=new Map()
    const used=new Set()
    const encountered=new Set()
    // These comparisons already have a hand-written explanation elsewhere in the course.
    for(const [a,b] of [["우산","우유"],["수학","학생"],["요약","약속"],["월요일","유월"],
      ["개#count","개"],["같이","가치"],["말투","한국말"],["예약","예매"],["한국어","한국말"],
      ["공부","공부하다"],["닫다","닫히다"],["학생","학생증"],["꽃","꽃잎"],["김밥","밥"],["가격","가치"],["입장료","음료"]])used.add(familyPairId(a,b))
    for(const unit of window.HARU_LESSONS){
      for(const page of unit.sections)plan.set(page,planFamilyPage(unit,page,used,encountered))
    }
    familyPlans.set(explanationLanguage,plan)
  }
  return familyPlans.get(explanationLanguage).get(section).map(card=>
    card.other?relatedWordPrompt(card):card.parts?compoundPrompt(card):card)
}
// Reserve authored etymologies for the lessons that teach them.
const authoredFamilyKeys=new Set(window.HARU_LESSONS.map(l=>(l.wordPrompt||wordPrompts[l.id])?.[0]))
function familyPairId(a,b){return JSON.stringify([a,b].sort())}
// Index the lexical base once, whether learners meet the noun or its 하다 predicate first.
function originHeadword(entry){
  if(entry?.key==="안녕하세요")return vocabulary.words.get("안녕")
  if(entry?.ko.endsWith("하다")&&entry.hanja){
    const noun=vocabulary.words.get(entry.ko.slice(0,-2))
    if(noun?.hanja===entry.hanja)return noun
  }
  return entry
}
function planFamilyPage(owner,section,used,encountered){
  const prompt=owner.wordPrompt||wordPrompts[owner.id]
  const focus=prompt&&vocabulary.words.get(prompt[0])
  const seen=new Map()
  let authored
  section.blocks.forEach((block,index)=>{
    for(const sentence of sectionFamilyExamples(block,owner)){
      const tokens=sentence.match(/[가-힣]+/gu)||[]
      for(const [n,token] of tokens.entries()){
        // In explanatory prose a bare 시 or 만 may be the honorific ending or the particle “only”.
        if(["시","만"].includes(token)&&["text","tip","repair","task","bridge"].includes(block.type))continue
        if(token==="거예요")continue
        const counted=/^(?:개|개를|개가|개예요)$/.test(token)&&["한","두","세","네","몇","다섯"].includes(tokens[n-1])
        const key=counted?"개#count":exampleKey(token,sentence,owner)
        const entry=originHeadword(vocabulary.words.get(key))
        if(entry&&entry.key!=="하다"&&entry.origin!=="Grammar"&&!familyGrammarForms.has(entry.key)&&!seen.has(entry.key))seen.set(entry.key,{entry,index,cue:token})
        if(!focus)continue
        let cue=token
        let direct=key===focus.key
        // 개 by itself can be a dog. A number identifies the counter in a worked example.
        if(focus.key==="개#count")direct=counted
        if(focus.ko.includes(" ")&&tokens.slice(n,n+focus.ko.split(" ").length).join(" ")===focus.ko){
          direct=true;cue=focus.ko
        }
        const alternatives=owner.wordPromptCues||familyCues[focus.key]||[]
        if(!direct&&!alternatives.includes(token)&&!alternatives.includes(key))continue
        if(!authored)authored={index,cue}
      }
    }
  })
  const cards=[]
  const usedRoots=new Set()
  const usedWords=new Set()
  if(authored&&!used.has(prompt[1])){
    used.add(prompt[1])
    used.add("compound:"+focus.key)
    cards.push({...authored,entry:focus,question:prompt[1],answer:owner.wordPromptAnswer||focus.note})
    usedWords.add(originHeadword(focus).key)
    for(const root of focus.roots)usedRoots.add(root)
  }
  // Prefer a pair on this page, then a relative introduced in an earlier unit.
  const candidates=[],extensions=[]
  for(const {entry,index,cue} of seen.values()){
    if(usedWords.has(entry.key))continue
    const spotlight=originSpotlights[entry.key]
    if(spotlight&&!encountered.has(entry.key)){
      const [relative,question,answer]=spotlight
      if(relative)used.add(familyPairId(entry.key,relative))
      usedWords.add(entry.key)
      cards.push({entry,index,cue,question,answer,id:"spotlight:"+entry.key})
      continue
    }
    const hada=entry.ko.endsWith("하다")&&entry.form===entry.hanja+" + 하다"
    const base=hada?entry.ko.slice(0,-2):entry.ko
    const parts=[...entry.hanja].map(c=>vocabulary.families.get(c))
    if(!encountered.has(entry.key)&&(hada||entry.form===entry.hanja)&&base.length===parts.length&&parts.length>1&&parts.every(r=>r?.kind==="Hanja")){
      candidates.push({entry,index,cue,parts,base,id:"compound:"+entry.key,score:6})
    }
    for(const root of entry.roots){
      if(root.key==="하-")continue
      if(root.kind!=="Hanja"&&root.kind!=="Korean roots")continue
      for(const other of root.members){
        if(originHeadword(other)!==other||other.ko===entry.ko||familyGrammarForms.has(other.key))continue
        const onPage=seen.get(other.key)
        if(onPage&&onPage.index>index)continue
        const introduce=!onPage&&!encountered.has(other.key)
        if(introduce&&!other.extra)continue
        const buildsOnWord=onPage&&other.hanja===root.key&&entry.hanja.length>1&&entry.ko.includes(other.ko)
        const score=(buildsOnWord?5:0)+(root.kind==="Hanja"?4:0)+(onPage?3:1)+(root.common?1:0)-(introduce?8:0)
        const id=familyPairId(entry.key,other.key)
        if(encountered.has(entry.key)){
          // On a review page, introduce one new compound from the example's family.
          // An ending on a familiar word never creates another question about that word.
          const compound=other.ko.length>entry.ko.length&&other.ko.includes(entry.ko)
          if(introduce&&(compound||root.kind==="Hanja"&&other.hanja.length>1)){
            extensions.push({entry:other,other:entry,root,cue,index,id,score})
          }
        }else if(!introduce||root.common){
          candidates.push({entry,other,root,cue,index,introduce,id,score})
        }
      }
    }
  }
  for(const candidate of candidates.sort((a,b)=>b.score-a.score)){
    const {entry,root,id}=candidate
    if(used.has(id)||usedWords.has(entry.key)||(root&&usedRoots.has(root)))continue
    used.add(id)
    if(candidate.introduce)encountered.add(candidate.other.key)
    if(root)usedRoots.add(root)
    usedWords.add(entry.key)
    cards.push(candidate)
  }
  if(!cards.length){
    for(const {entry,index,cue} of seen.values()){
      const id="origin:"+entry.key
      if(encountered.has(entry.key)||entry.ko.endsWith("하다")||!entry.note||authoredFamilyKeys.has(entry.key)||used.has(id))continue
      const question=explanationLanguage==="zh-Hans"?entry.ko+" 这个词是怎么来的？":"Where does the word "+entry.ko+" come from?"
      cards.push({entry,index,cue,id,question,answer:entry.note})
      used.add(id)
      break
    }
  }
  if(!cards.length){
    const extra=extensions.sort((a,b)=>b.score-a.score).find(c=>!used.has(c.id))
    if(extra){
      cards.push(extra)
      used.add(extra.id)
      encountered.add(extra.entry.key)
    }
  }
  for(const key of seen.keys())encountered.add(key)
  return cards
}

function compoundPrompt({entry,parts,index,cue,id,base}){
  const zh=explanationLanguage==="zh-Hans"
  const question=zh?base+"（"+entry.hanja+"）里的汉字各是什么意思？合起来呢？":
    "What does each character in "+base+" ("+entry.hanja+") tell you about the word?"
  const gloss=(word,meaning)=>zh?word+"（"+meaning+"）":word+" ("+meaning+")"
  const pieces=parts.map((root,i)=>gloss(base[i]+" "+root.key,familyMeaning(root)))
  const answer=pieces.join(" + ")+" → "+gloss(entry.ko,wordMeaning(entry))
  return {entry,index,cue,question,answer,id}
}

function relatedWordPrompt({entry,other,root,cue,index,id,introduce}){
  const zh=explanationLanguage==="zh-Hans"
  const comparison=introduce?other.ko+(zh?"（"+wordMeaning(other)+"）":" (“"+wordMeaning(other)+"”)"):other.ko
  const question=root.kind==="Hanja"?
    (zh?entry.ko+" 和 "+comparison+" 里能找到哪个相同的汉字？它是什么意思？":"Can you find a Hanja character in both "+entry.ko+" and "+comparison+"? What does it mean?"):
    (zh?entry.ko+" 和 "+comparison+" 共用哪个词根？":"Which Korean root connects "+entry.ko+" and "+comparison+"?")
  const rootName=root.kind==="Hanja"?root.key+" ("+root.readings.join(" / ")+")":lessonTranslation(root.key)
  const pair=zh?entry.ko+"（"+wordMeaning(entry)+"）和 "+other.ko+"（"+wordMeaning(other)+"）":
    entry.ko+" (“"+wordMeaning(entry)+"”) and "+other.ko+" (“"+wordMeaning(other)+"”)"
  let answer
  if(root.kind==="Hanja"){
    answer=zh?pair+" 里都有「"+root.key+"」（"+root.readings.join("、")+"）。这个字有“"+familyMeaning(root)+"”的意思。":
      pair+" share "+rootName+", meaning “"+familyMeaning(root)+"”."
  }else{
    answer=zh?pair+" 都属于「"+rootName+"」词族，和“"+familyMeaning(root)+"”有关。":
      pair+" belong to the "+rootName+" family (“"+familyMeaning(root)+"”)."
  }
  if(root.kind==="Hanja"&&other.hanja===root.key&&entry.form===entry.hanja&&entry.hanja.length>1&&entry.note){
    answer+=" "+lessonTranslation(entry.note)
  }
  return {index,entry,cue,question,answer,id}
}

function familyPromptGroup(cards){
  if(!cards.length)return ""
  return '<aside class="family-prompt"><div class="tagline"><img src="assets/saemi-icon.svg" width="30" height="30" alt=""><span><span lang="ko">어원 따라</span> · '+escapeHTML(lessonTranslation("Trace the roots"))+'</span></div>'+cards.map(({entry,question,answer})=>
    '<div class="family-question"><div class="form-line">'+wordSound(entry)+'<span class="small">'+escapeHTML(wordMeaning(entry))+'</span></div>'+
    '<details><summary>'+escapeHTML(lessonTranslation(question))+' '+icon("down",16)+'</summary>'+
    wordForm(entry)+'<p>'+prose(answer)+'</p>'+componentLinks(entry,true)+
    btn("wordPage","Explore "+escapeHTML(entry.ko)+" →","text-btn",entry.key)+'</details></div>'
  ).join("")+'</aside>'
}
