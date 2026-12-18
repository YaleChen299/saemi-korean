// Optional content checks. Run on trusted lesson scripts with "node check.mjs".
import fs from 'node:fs'
import {checkProgress} from './check-progress.mjs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {strict as assert} from 'node:assert'
import vm from 'node:vm'
const root=fileURLToPath(new URL('../../',import.meta.url))
const source=fs.readFileSync(path.join(root,'index.html'),'utf8')
const scripts=[...source.matchAll(/<script src="([^"]+)">/g)].map(m=>m[1])
function asset(file){
  assert.ok(fs.existsSync(path.join(root,file)), 'Missing file '+file)
}
for(const [,attribute,target] of source.matchAll(/(src|href)="([^"#]+)"/g)){
  if(attribute==="href"&&target.startsWith("https://"))continue
  asset(target)
}
for(const dir of ['lessons','locales/zh-Hans']){
  const registered=scripts.filter(file=>file.startsWith(dir+'/')).sort()
  const files=fs.readdirSync(path.join(root,dir)).filter(name=>name.endsWith('.js'))
  assert.deepEqual(registered,files.map(name=>dir+'/'+name).sort(),'Check script registrations in '+dir)
}
const context={window:{HARU_LESSONS:[]}}
for(const file of scripts.filter(s=>s.startsWith("lessons/"))){
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file,timeout:1500})
}
const clips=vm.runInNewContext(fs.readFileSync(path.join(root,"audio/clips.js"),"utf8")+";courseRecordings",context)
for(const [text,file] of Object.entries(clips)){
  assert.ok(text.trim()&&/^audio\/[a-z0-9_]+\.mp3$/.test(file))
  asset(file)
}
const lessons=context.window.HARU_LESSONS
assert.deepEqual(lessons.slice(0,25).map(l=>l.number),Array.from({length:25},(_,i)=>String(i).padStart(2,'0')),"Expected the Hangul introduction followed by Units 01–24")
const renderer={...context,document:{querySelector:()=>null},lesson:lessons[0]}
for(const file of ['app/ui.js','app/lesson-language.js','locales/zh-Hans.js',...scripts.filter(s=>s.startsWith('locales/zh-Hans/')),'pronunciation/sound.js','pronunciation/sound-rules.js','pronunciation/pronunciation.js','pronunciation/family-readings.js','app/course.js','vocabulary/word-data.js','vocabulary/word-examples.js','vocabulary/word-families.js','vocabulary/dialogue-words.js','vocabulary/sentence-meaning.js','vocabulary/vocabulary.js','vocabulary/section-families.js']){
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),renderer,{filename:file})
}
const {grammarHanja,grammarGloss,lessonGrammar,ruleName,grammarText}=vm.runInNewContext(
  '({grammarHanja,grammarGloss,lessonGrammar,ruleName,grammarText})',renderer)
for(const l of lessons)for(const term of l.grammarTerms||lessonGrammar[l.id]||[]){
  assert.ok(grammarGloss[term]&&grammarHanja[term],"Missing grammar term "+term)
}
const chinese=vm.runInNewContext('lessonLocales["zh-Hans"]',renderer)
for(const lesson of lessons){
  assert.ok(chinese.titles[lesson.id]?.every(part=>/[\u3400-\u9fff]/u.test(part)), "Missing Chinese course title for "+lesson.id)
  const translations=chinese.lessons[lesson.id]
  for(const section of lesson.sections){
    for(const block of section.blocks){
      const labels=block.type==="listeningQuiz"?block.questions.flatMap(q=>[q.ask,...q.options,q.why]):
        block.type==="patternPeek"?[block.label,block.note]:
        block.type==="repair"?[block.ask,block.why]:
        block.type==="contrast"?[block.chinese,block.japanese]:
        block.type==="frame"?[block.prompt]:
        block.type==="task"&&block.followUp?[block.prompt,block.followUp,...(block.speakers||[])]:[]
      if(block.type==="exchange" || (block.type==="examples" && block.speakers)){
        assert.ok(block.register?.level && block.register.note, "Missing dialogue register note in "+lesson.id)
        labels.push(block.register.note)
      }
      for(const source of labels)assert.ok(translations?.[source]||chinese.shared[source]||chinese.catalog[source],"Missing Chinese activity text: "+source)
    }
    const teachingText=[section.title,...section.blocks.flatMap(b=>b.text?[b.text,b.title].filter(Boolean):[])]
    for(const source of teachingText)assert.ok(translations?.[source]||chinese.shared[source],
      "Missing Simplified Chinese in "+lesson.id+": "+source)
  }
}
const read=vm.runInNewContext('pronunciation',renderer)
const artSet=vm.runInNewContext('props',renderer)
const {soundGroups,changeGroups,pronunciationRules:rules}=vm.runInNewContext("({soundGroups,changeGroups,pronunciationRules})",renderer)
assert.deepEqual(Array.from(changeGroups,id=>soundGroups[id].ko),["교체","탈락","첨가","축약"])
for(const id of changeGroups){
  const g=soundGroups[id]
  assert.ok(read(g.example).keys.some(k=>rules[k].group===id),g.example+" needs a matching overview label")
}
for(const [key,rule] of Object.entries(rules)){
  assert.match(ruleName(rule),/\p{Script=Han}/u,key)
  if(rule.alias)for(const alias of rule.alias.split(" · "))assert.match(grammarText(alias),/\p{Script=Han}/u,alias)
  assert.ok(soundGroups[rule.group]&&rule.example&&rule.ko&&rule.en&&rule.pattern&&rule.why,"Incomplete rule "+key)
  if(changeGroups.includes(rule.group))assert.match(rule.book,/^\d+\.\d+$/)
  if(rule.article)assert.match(rule.article,/^\d+(?:–\d+)?$/)
  const sample=read(rule.example)
  if(sample.sound!==rule.example)assert.ok(sample.keys.includes(key),key+" does not match "+rule.example)
}
assert.equal(rules.link.group,"join")
assert.equal(rules.final.group,"replace")
assert.equal(rules.loss.group,"drop")
assert.equal(rules.air.group,"merge")
assert.equal(rules.insert.group,"add")
vm.runInNewContext(`for(const [text,[sound,labels]] of readings){
  if(!sound||!labels.length||labels.some(label=>!pronunciationRules[label]))throw Error('Invalid pronunciation for '+text)
}`,renderer)
for(const [k,expected] of Object.entries({
  "닫히다":"다치다","값이":"갑씨","앉다":"안따","국립":"궁닙","음료":"음뇨","생산량":"생산냥","설날":"설랄",
  "담요":"담뇨","입학":"이팍","깻잎":"깬닙","넓게":"널께","일정":"일쩡","문고리":"문꼬리",
  "약속이":"약쏘기","꽃잎은":"꼰니픈","연락을":"열라글","국물을":"궁무를","한국어를":"한구거를",
  "연락을 못 받았어요.":"열라글 몯 빠다써요.","지하철역이 가까워요.":"지하철려기 가까워요.",
  "꽃이":"꼬치","꽃잎":"꼰닙","꽃잎이 예뻐요.":"꼰니피 예뻐요.","읽다":"익따","읽는":"잉는","읽고":"일꼬",
  "책을 읽어요.":"채글 일거요.","갈 수 있어요?":"갈 쑤 이써요?","같이 갈게요.":"가치 갈께요.",
  "학교":"학꾜","국물":"궁물","연락":"열락","좋다":"조타","좋아요":"조아요","몇 시에 끝나요?":"멷 씨에 끈나요?",
  "저는 오늘 도서관에서 논문을 열심히 읽어요.":"저는 오늘 도서과네서 논무늘 열씸히 일거요.",
  "세 시에 만나요. 카페가 닫혔어요.":"세 시에 만나요. 카페가 다처써요.",
  "작은 검은색 가방이요.":"자근 거믄색 까방이요.","밥 먹어요.":"밤 머거요.","옷이 작아요.":"오시 자가요.","옷 안":"오 단","싶었지만":"시펃찌만",
  "갈 거예요.":"갈 꺼예요.","못 갔어요.":"몯 까써요.","단위":"다뉘","갑니다":"감니다","한국말":"한궁말","이름은":"이르믄","가방이":"가방이"
}))assert.equal(read(k).sound,expected,k)
for(const [k,keys] of Object.entries({
  "꽃이":["link"],"꽃잎":["insert","final","nasal"],"좋다":["air"],"좋아요":["loss"],
  "꽃잎이":["insert","final","nasal","link"],"읽는":["cluster","nasal"],"읽어요":["split"],"닫히다":["air","palatal"],
  "국물":["nasal"],"음료":["liquidNasal"],"연락":["liquid"],"학교":["tense"],"앉다":["cluster","stemTense"],
  "생산량":["liquidException"],"일정":["sinoTense"],"갈게요":["future"],"한자":["wordTense"],"옷 안":["final","root"],
  "같이":["palatal"],"갈 수 있어요":["future","link"],"밥 먹어요":["nasal","link"]
}))assert.deepEqual([...read(k).keys],keys,k)
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length,"Lesson IDs must differ")
assert.equal(new Set(lessons.map(l=>l.number)).size,lessons.length,"Lesson numbers must differ")
const types="patternPeek bridge repair contrast soundFocus frame text subhead tip note image examples diagram forms attach builder sounds letters composer syllables exchange breakdown rules soundOverview soundSteps practice ear listeningQuiz task".split(" ")
function checkLesson(lesson,label=lesson.id){
  assert.ok(lesson.id&&lesson.number&&lesson.title&&/[가-힣]/.test(lesson.korean)&&lesson.sections.length&&lesson.words.length&&lesson.quiz.length)
  let hasGraphic=!!lesson.art
  if(lesson.art){asset(lesson.art);assert.ok(lesson.artAlt?.trim(),"Describe the lesson cover")}
  for(const file of Object.values(lesson.audio||{}))asset(file)
  for(const [k,entry] of Object.entries(lesson.readings||{})){
    assert.ok(k&&Array.isArray(entry)&&/[가-힣]/.test(entry[0])&&entry.slice(1).every(key=>Object.hasOwn(rules,key)),"Invalid reading for "+k)
  }
  for(const section of lesson.sections){
    assert.ok(section.title&&section.label&&section.blocks.length)
    for(const block of section.blocks){
      assert.ok(types.includes(block.type),'Unknown block '+block.type)
      if(block.type==='exchange'){
        assert.ok(lesson.scene.length&&block.rows.length)
        for(const [file,ko,en] of lesson.scene){if(!artSet[file])asset("assets/"+file+".svg");assert.ok(ko&&en)}
        for(const [who,k,en] of block.rows)assert.ok(who&&k&&en)
      }
      if(block.chunks)assert.equal(block.chunks.reduce((sum,[,n])=>sum+n,0),block.line.split(/\s+/).length,"Chunk coverage: "+block.line)
      if(block.type==='breakdown')assert.equal(block.parts.length,block.line.split(/\s+/).length,block.line)
      if(block.type==='soundSteps'){
        for(const [word,boundary,steps] of block.rows){
          assert.ok(boundary&&steps.every(([key,note])=>rules[key]&&note),word)
          assert.deepEqual(Array.from(steps,step=>step[0]),Array.from(read(word,lesson).keys),"Step labels for "+word)
        }
      }
      if(block.type==='practice'&&block.kind==='classify'){
        const seen=new Set()
        for(const [word,,key] of block.rows){
          assert.ok(read(word,lesson).keys.includes(key),"Wrong practice label for "+word)
          seen.add(rules[key].group)
        }
        assert.deepEqual(seen,new Set([...changeGroups,"join"]))
      }
      if(block.type==='practice'){
        assert.ok(block.kind&&Array.isArray(block.rows))
        for(const row of block.rows)assert.ok(row.length===4&&row.every(Boolean),block.kind)
        if(!block.rows.length)assert.ok(['counting','calendar','places','requests','meeting','respect','ability','rules','reschedule','descriptions','relative-time','choices','experience','sound-lab','day-out'].includes(block.kind))
      }
      if(block.type==='task')assert.ok(block.answer&&block.prompt&&block.meaning&&block.criteria.length)
      if(block.type==='listeningQuiz'){
        assert.ok(block.questions.length>=2)
        for(const q of block.questions){
          assert.ok(/[가-힣]/.test(q.clip)&&q.ask&&q.why)
          assert.ok(q.options.length>=2&&new Set(q.options).size===q.options.length&&Number.isInteger(q.answer)&&q.options[q.answer])
        }
      }
      if(block.type==='ear')assert.ok(block.rows.every(([ko,t])=>ko&&t))
      if(block.type==='sounds')for(const [k,expected] of block.rows)assert.equal(read(k).sound,expected,k)
      if(block.type==='image'){asset(block.src);assert.ok(block.alt);hasGraphic=true}
      if(block.type==='letters'){
        assert.ok(block.rows.length)
        for(const [letter,ko,hint] of block.rows){
          assert.ok(/^[ㄱ-ㅎㅏ-ㅣ]$/.test(letter)&&/^[가-힣]$/.test(ko)&&hint,"Invalid letter card "+letter)
        }
      }
      if(block.type==='diagram'||block.type==='syllables'){
        const tiles=block.type==='diagram'?block.parts:block.words
        assert.ok(tiles.length)
        hasGraphic=true
        for(const [k,en,reading,file] of tiles){
          if(file)asset(file.includes('/')?file:'assets/'+file+'.svg')
          if(block.type==='syllables'){
            assert.ok(/^[가-힣]{2}$/.test(k)&&en&&/^\S+ \S+$/.test(reading)&&file,"Expected two syllables, meaning, two reading hints and artwork for "+k)
          }
        }
        if(block.swap)assert.equal([...block.swap].sort().join(),block.parts.map((_,i)=>i).sort().join())
      }
      if(block.type==='examples'){
        for(const [ko,translation,roles] of block.rows){
          assert.ok(ko&&translation)
          if(roles)assert.equal(roles.length,ko.split(/\s+/).length,ko)
        }
      }
    }
  }
  assert.ok(hasGraphic,lesson.id+" needs a graphic")
  for(const word of lesson.words){
    assert.ok(word.length===4&&word.every(field=>typeof field==="string"&&field.trim()),"Include Korean, English, group and an origin or usage note for "+word[0])
    assert.match(word[0],/[가-힣ㄱ-ㅎㅏ-ㅣ]/,"Expected playable Korean vocabulary")
  }
  const questions=lesson.quiz.flatMap(group=>group.items)
  assert.ok(questions.length)
  if(lessons.includes(lesson)&&Number(lesson.number)<=24){
    assert.ok(lesson.quiz.length>=4&&questions.length>=12&&lesson.sources.length,lesson.id)
    assert.equal(new Set(lesson.words.map(w=>w[0])).size,lesson.words.length,lesson.id)
  }
  for(const q of questions){
    assert.ok(q.audioBeforeAnswer===undefined||["none","prompt"].includes(q.audioBeforeAnswer),"Unknown quiz audio policy: "+q.ask)
    assert.ok(q.ask&&q.why)
    if(q.tiles){
      assert.ok(q.order.length && q.order.every(i=>q.tiles[i]))
      assert.equal(q.order.length,new Set(q.order).size,q.ask)
      if(q.solution)assert.equal(q.order.map(i=>q.tiles[i]).join(" "),q.solution.replace(/[.!?]$/,""),q.ask)
    }else assert.ok(q.options.length>=2 && q.options[q.answer],q.ask)
  }
  console.log('Checked',label,lesson.sections.length,'sections,',lesson.words.length,'words,',questions.length,'questions')
}
for(const lesson of lessons)checkLesson(lesson)

const {buildVocabulary,wordExamples,wordPrompts,wordHanja,hanjaCharacters,meaningLinks,koreanFamilies,grammarFamilies,borrowingGroups}=vm.runInNewContext(
  '({buildVocabulary,wordExamples,wordPrompts,wordHanja,hanjaCharacters,meaningLinks,koreanFamilies,grammarFamilies,borrowingGroups})',renderer)
const courseWords=buildVocabulary(lessons)
const exampleKey=vm.runInNewContext('exampleKey',renderer)
for(const [surface,sentence,key] of [
  ["눈을","눈을 감으면 눈물이 나요.","눈#eye"],
  ["눈을","눈을 모아서 눈사람을 만들어요.","눈#snow"],
  ["도서관에서는","도서관에서는 책을 읽어요.","도서관"],
  ["기다려요","친구를 기다려요.","기다리다"]
])assert.equal(exampleKey(surface,sentence,lessons[0]),key)
const dialogueEntry=vm.runInNewContext('dialogueEntry',renderer)
for(const lesson of lessons){
  for(const section of lesson.sections)for(const block of section.blocks){
    if(block.type!=="exchange")continue
    for(const [,line] of block.rows)for(const form of line.match(/[가-힣]+/gu)||[]){
      assert.ok(dialogueEntry(form,lesson),"Missing dialogue vocabulary: "+lesson.id+" · "+form)
    }
  }
}
const {familyWords,familyExamples,familyPhrases,dictionaryLink}=vm.runInNewContext(
  '({familyWords,familyExamples,familyPhrases,dictionaryLink})',renderer)
for(const key of courseWords.words.keys())assert.ok(chinese.meanings[key],"Missing Chinese meaning for "+key)
for(const [,ko,en] of [...wordExamples,...familyExamples]){
  assert.ok(chinese.catalog[en]||chinese.shared[en],"Missing Chinese example translation for "+ko)
}
for(const l of lessons)for(const group of l.quiz)for(const q of group.items)for(const source of [q.ask,q.why]){
  assert.ok(chinese.catalog[source]||chinese.shared[source]||chinese.lessons[l.id][source],"Missing Chinese quiz copy: "+source)
}
const sharedKeys=new Set(familyWords.map(([key])=>key))
assert.equal(sharedKeys.size,familyWords.length,"Duplicate supplemental sense")
assert.equal(new Set(familyWords.map(row=>row[3])).size,familyWords.length,"Duplicate dictionary sense")
for(const [key,en,form,id,spoken] of familyWords){
  const entry=courseWords.words.get(key)
  assert.ok(en&&entry?.roots.length,"Missing family for "+key)
  assert.ok(Number.isInteger(id)&&id>0&&dictionaryLink(entry).endsWith("ParaWordNo="+id),key)
  assert.equal(read(entry.ko).sound,spoken||entry.ko,key)
  if(entry.extra)assert.equal(entry.occurrences.length,0,key)
}
for(const [pair,[sound,keys]] of familyPhrases){
  assert.ok(keys.length&&keys.every(k=>rules[k])&&familyExamples.some(row=>row[1].includes(pair)),pair)
  assert.equal(read(pair).sound,sound,pair)
}
for(const f of courseWords.index.filter(f=>f.kind==="Hanja")){
  assert.ok(new Set(f.members.map(e=>e.key)).size>=2,"Need related words for "+f.key)
}
for(const [key,yes,no] of [["手","가수","손님"],["謝","사과#apology","사과"],["銀","은#silver","은"],
  ["눈 (snow)","눈길#snow","눈#eye"],["눈 (eye)","눈물","첫눈"],["쓰-","쓰기","쓰다#use"]]){
  const family=courseWords.families.get(key)
  assert.ok(family.members.some(e=>e.key===yes)&&!family.members.some(e=>e.key===no),key)
}
assert.ok(courseWords.families.get("學").common&&courseWords.families.get("손").common)
assert.ok(!courseWords.families.get("箇").common)
for(const [text,spoken] of Object.entries({
  "몇 학년이에요?":"며 탕녀니에요?", "눈길이 미끄러워요.":"눈끼리 미끄러워요.",
  "색연필과 필통의 색깔이 같아요.":"생년필과 필통에 색까리 가타요.",
  "회원 가입은 무료예요.":"회원 가이븐 무료예요.", "돌아갈 거예요.":"도라갈 꺼예요."
}))assert.equal(read(text).sound,spoken,text)
for(const [glyph,key] of Object.entries(meaningLinks)){
  assert.ok(courseWords.families.get(glyph)?.members.length&&courseWords.words.has(key),glyph+" → "+key)
}
for(const [glyph,reading,meaning] of hanjaCharacters){
  assert.match(glyph,/^\p{Script=Han}$/u)
  assert.match(reading,/^[가-힣]$/)
  assert.ok(meaning.trim(),glyph)
}
assert.equal(new Set(hanjaCharacters.map(row=>row[0])).size,hanjaCharacters.length)
for(const key of [...Object.keys(wordHanja),...wordExamples.flatMap(([keys])=>keys),...familyExamples.flatMap(([keys])=>keys),
  ...[...koreanFamilies,...grammarFamilies,...borrowingGroups].flatMap(row=>row[2])]){
  assert.ok(courseWords.words.has(key),"Unregistered word sense "+key)
}
function checkWords(list){
  const {words,byLesson,families}=buildVocabulary(list)
  for(const l of list){
    const rows=byLesson.get(l.id)
    const [focus,question]=l.wordPrompt||wordPrompts[l.id]||[]
    assert.ok(rows.some(r=>r.entry.key===focus)&&question&&words.get(focus).note,"Add a word prompt and explanation in "+l.id)
    for(const {entry,hint,index} of rows){
      assert.equal(entry.ko,l.words[index][0],entry.key)
      for(const glyph of hint.match(/\p{Script=Han}/gu)||[]){
        if(entry.origin!=="Loanword")assert.ok((entry.hanja+entry.variant).includes(glyph),"Missing "+glyph+" in "+entry.key)
      }
    }
    for(const [kind,key,meaning,members] of l.wordFamilies||[]){
      assert.ok(kind&&key&&meaning&&members.length&&members.every(k=>words.has(k)),l.id+" word family "+key)
    }
  }
  for(const {key,examples,roots,origin} of words.values()){
    assert.ok(origin&&new Set(examples.map(r=>r[0])).size>=3,"Need three examples for "+key)
    for(const [ko,en] of examples){
      assert.ok(/[가-힣]/.test(ko)&&/[a-z]/i.test(en)&&read(ko).sound,"Missing Korean or translation for "+key)
    }
    for(const root of roots)assert.ok(families.get(root.key).members.includes(words.get(key)),key)
  }
  for(const key of ["개#count","안#in","분#time","쓰다#use"]){
    assert.notEqual(words.get(key),words.get(key.split("#")[0]))
  }
  assert.ok(families.get("學").members.some(e=>e.ko==="학교"))
  assert.ok(families.get("學").members.some(e=>e.ko==="학생"))
  assert.ok(!families.get("個").members.some(e=>e.key==="개"))
}
const grammarForms=vm.runInNewContext("familyGrammarForms",renderer)
// Preserve every authored question and keep its anchor in visible teaching material in both languages.
for(const lang of ["en","zh-Hans"]){
  vm.runInNewContext("explanationLanguage="+JSON.stringify(lang),renderer)
  const questions=new Set(),identities=new Set()
  const introductions=[]
  let pages=0,compounds=0
  for(const l of lessons){
    renderer.lesson=l
    const prompt=l.wordPrompt||wordPrompts[l.id]
    const placements=l.sections.flatMap(section=>{
      const cards=renderer.sectionFamilyPrompts(l,section)
      assert.equal(new Set(cards.map(card=>card.entry.key)).size,cards.length)
      if(cards.length)pages++
      for(const card of cards){
        if(card.id?.startsWith("spotlight:")){
          introductions.push(card.id)
          if(lang==="zh-Hans")for(const copy of [card.question,card.answer]){
            assert.notEqual(renderer.lessonTranslation(copy),copy,"Translate the origin prompt for "+card.entry.key)
          }
        }
        assert.notEqual(card.entry.key,"하다")
        if(card.id?.startsWith("[")){
          const [a,b]=JSON.parse(card.id)
          assert.ok(a!=="하다"&&b!=="하다"&&a+"하다"!==b&&b+"하다"!==a,card.id)
        }
        assert.ok(!grammarForms.has(card.entry.key),card.entry.key+" is a grammatical form")
        if(l.id==="respect")assert.notEqual(card.cue,"시","Honorific 시 is not the hour 時")
        if(l.id==="choices")assert.notEqual(card.cue,"만","The particle 만 is not the number 萬")
        if(l.id==="present")assert.ok(!(card.question+card.answer).includes("책상"),"Introduce 책상 with its Unit 02 example")
        assert.ok(!questions.has(card.question),card.question)
        questions.add(card.question)
        if(card.id){
          assert.ok(!identities.has(card.id),card.id)
          identities.add(card.id)
          if(card.id.startsWith("compound:"))compounds++
        }
        const lines=renderer.sectionFamilyExamples(section.blocks[card.index],l)
        if(card.id===renderer.familyPairId("책","책상")){
          assert.ok(lines.includes("책상 위에 책이 있어요."))
          assert.ok(card.answer.includes("床"))
        }
        if(l.id==="particles"&&card.question===prompt[1])assert.ok(card.cue.startsWith("수학"))
        assert.ok(lines.some(line=>line.includes(card.cue)),l.id+" has no visible cue for "+card.question)
      }
      return Array.from(cards)
    })
    if(l.id==="particles")assert.ok(placements.some(card=>card.entry.key==="책상"&&card.id===renderer.familyPairId("책","책상")),"Keep the book/desk comparison at the desk example")
    assert.ok(placements.some(card=>card?.question===prompt[1]&&card.entry.key===prompt[0]),l.id+" lost its "+lang+" family prompt")
  }
  console.log(lang,pages,"pages with",questions.size,"distinct family questions, including",compounds,"Hanja breakdowns")
  const spotlights=vm.runInNewContext("Object.keys(originSpotlights)",renderer)
  assert.deepEqual(introductions.sort(),Array.from(spotlights,key=>"spotlight:"+key).sort())
  assert.ok(pages>=97,"Keep contextual family coverage across the published course")
}
vm.runInNewContext('explanationLanguage="en"',renderer)
checkWords(lessons)
await checkProgress(lessons)
console.log("Checked",courseWords.words.size,"meanings,",courseWords.index.length,"groups and",wordExamples.length+familyExamples.length,"shared examples")

// The authoring workspace also checks its unpublished lesson template.
export function checkTemplate(file){
  const template={window:{HARU_LESSONS:[]}}
  vm.runInNewContext(fs.readFileSync(file,'utf8'),template,{filename:'lesson-template.js',timeout:1500})
  assert.equal(template.window.HARU_LESSONS.length,1)
  const starter=template.window.HARU_LESSONS[0]
  checkLesson(starter,'lesson-template.js')
  checkWords([...lessons,starter])
}
