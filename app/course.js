// Course navigation, graded-quiz-independent practice and optional oral self-checks.
function wonAmount(won){
  if(won===0)return "0원"
  const digits="영일이삼사오육칠팔구"
  function group(n){
    return [...String(n)].map((ch,i,all)=>{
      const unit=["","십","백","천"][all.length-i-1]
      return ch==="0"?"":(ch==="1"&&unit?"":digits[ch])+unit
    }).join("")
  }
  const high=Math.floor(won/10000),low=won%10000
  return [high?(high===1?"":group(high))+"만":"",low?group(low):"","원"].filter(Boolean).join(" ")
}
function courseIndex(){
  stopSound()
  $("#status").classList.remove("show")
  const progress=l=>loadLocal(l.id+"-v"+l.version,l===lesson?state:{})
  const units=library.filter(l=>l.number!=="00")
  const done=l=>progress(l).done?.length===l.sections.length
  const count=library.filter(done).length,next=library.find(l=>!done(l))
  const row=l=>{
    const p=progress(l)
    return btn("openLesson",'<b>'+escapeHTML(l.number==="00"?"Intro":l.number)+'</b><span>'+escapeHTML(lessonDisplayTitle(l))+'</span><small>'+(p.done?.length||0)+' / '+l.sections.length+'</small>'+(done(l)?icon("check",16):""),"library-choice"+(lesson===l?" on":""),l.id,lesson===l?'aria-current="page"':'')
  }
  const modules=["Build a sentence","Get through a day","Make plans with others","Describe and tell a story"]
  modal("Course map",'<div class="spread"><span>Units studied</span><b>'+count+' / '+library.length+'</b></div>'+meter(count,library.length)+
    (next?btn("openLesson",escapeHTML(lessonTranslation("Next unfinished ·"))+" "+next.number+" "+escapeHTML(lessonDisplayTitle(next)),"primary compact",next.id):'<p>All units studied</p>')+
    '<h3>Quick access</h3>'+library.filter(l=>l.number==="00").map(row).join("")+btn("openLesson",icon("sound",18)+"Unit 23 · Sound changes","text-btn","sound-lab")+
    units.map((l,i)=>(i%6===0?'<h3>'+(modules[i/6]||"More lessons")+'</h3>':"")+row(l)).join(""))
  $("#dialog").scrollTop=0
}
function courseBlock(b,i,v){
  const show=(label,inside)=>'<details><summary>'+escapeHTML(label)+icon("down",16)+'</summary>'+inside+'</details>'
  switch(b.type){
    case "exchange":return sceneStrip()+registerControl(b,i)+(b.rows.length>1?btn("playExchange",icon("play",16)+"Play all","secondary compact",i,'aria-pressed="false"')+btn("rolePlay","Speaking practice","text-btn",i):"")+b.rows.map(([who,k,en],rowIndex)=>
      '<div class="dialogue"><b>'+who+'</b><div><div class="korean">'+prose(k)+'</div>'+sentenceMeaning(k,en,"dialogue-"+i+"-"+rowIndex,lesson,true)+guide(k)+'</div>'+listen(k)+'</div>').join("")
    case "breakdown":{
      const exchange=lesson.sections.flatMap(s=>s.blocks).filter(block=>block.type==="exchange").flatMap(block=>block.rows).find(([,ko])=>ko===b.line)
      return chunkReader(b)+'<h3>Word by word</h3><div class="chunks">'+b.line.split(" ").map((w,j)=>
      '<div>'+word(w.replace(/[,.?!]/g,""))+'<div class="meaning">'+prose(b.parts[j])+'</div></div>').join("")+'</div>'+sentence(b.line)+sentenceMeaning(b.line,exchange?.[2],"breakdown-"+i,lesson,!!exchange)+guide(b.line)
    }
    case "rules":return soundGuide()
    case "soundOverview":return soundOverview()
    case "soundSteps":return b.rows.map(([example,boundary,steps])=>
      '<div class="sound-path"><b lang="ko">'+escapeHTML(boundary)+'</b>'+
      '<ol>'+steps.map(([key,change])=>'<li>'+ruleLabel(key)+' <span>'+escapeHTML(change)+'</span></li>').join("")+'</ol>'+
      soundSample(example)+'</div>').join("")
    case "ear":return b.rows.map(([k,en],j)=>'<div class="hear">'+btn("listenOnly",icon("sound",18)+" "+(j+1),"primary compact","",'data-clip="'+attr(k)+'" aria-label="'+attr(lessonTranslation("Listen to clip {number}").replace("{number}",j+1))+'"')+
      show("Show transcript",'<p>'+word(k)+'</p>'+sentenceMeaning(k,en,"ear-"+i+"-"+j,lesson)+guideLine(k,true))+'</div>').join("")
    case "listeningQuiz":return '<h3>Listening check</h3><p>Listen before choosing an answer. Replay as needed, or open the transcript.</p>'+b.questions.map((q,j)=>{
      const choice=v?.["choice"+j]
      const play=btn("listenOnly",icon("sound",18)+" "+lessonTranslation("Play recording {n}").replace("{n}",j+1),"primary compact","",'data-clip="'+attr(q.clip)+'"')
      return '<fieldset><legend>'+prose(q.ask)+'</legend>'+play+
        show("Show transcript",'<p lang="ko">'+escapeHTML(q.clip)+'</p>')+
        '<div class="chips">'+q.options.map((opt,n)=>btn("exercise",escapeHTML(opt),choice===n?"on":"secondary",[i,"choice"+j,n].join(":"),'aria-pressed="'+(choice===n)+'"')).join("")+'</div>'+
        (choice===undefined?"":'<div class="practice-result" aria-live="polite"><strong>'+lessonTranslation(choice===q.answer?"Correct!":"Listen again and try another answer.")+'</strong><p>'+prose(q.why)+'</p></div>')+'</fieldset>'
    }).join("")
    case "task":{
      const prompt='<h3>'+(Number(lesson.number)%6===0?"Checkpoint "+(Number(lesson.number)/6):"Your turn")+'</h3><p>'+prose(b.prompt)+'</p>'
      const sample=b.answer.match(/[^.!?]+[.!?]?/g).map((k,j)=>'<div class="sample"><div>'+(b.speakers?'<strong>'+escapeHTML(lessonTranslation(b.speakers[j]))+'</strong> ':"")+prose(k.trim())+(k.includes("→")?"":guide(k.trim()))+'</div>'+(k.includes("→")?"":listen(k.trim()))+'</div>').join("")+sentenceMeaning(b.answer,b.meaning,"task-"+i,lesson)
      const criteria='<h3>Self-check</h3>'+b.criteria.map((t,j)=>'<label class="criterion"><input type="checkbox" data-criterion="'+j+'" '+(state.criteria?.[j]?'checked':'')+'>'+escapeHTML(t)+'</label>').join("")
      if(!b.followUp)return prompt+show("Compare with a possible answer",sample)+criteria
      const comparing=v?.attempt===1
      const prompts=["I’ve tried my own answer. Compare","Put the model away and try a new prompt","Compare again"]
      const compare=btn("exercise",prompts[v?.attempt||0],"secondary",[i,"attempt",comparing?2:1].join(":"),'aria-expanded="'+comparing+'"')
      if(comparing)return prompt+compare+sample+criteria
      if(v?.attempt===2)return '<h3>'+escapeHTML(lessonTranslation(b.followUpTitle || "Change one detail"))+'</h3><p>'+prose(b.followUp)+'</p>'+compare
      return prompt+compare
    }
    case "practice":return practice(b,i,v)
  }
}
function exerciseAction(value){
  const [num,key,val]=value.split(":")
  const i=Number(num),s=widgets.get(keyFor(i))||{}
  stopSound()
  s[key]=Number(val)
  if(key!=="reveal")s.reveal=0
  if(key==="swap")[s.left,s.right]=[s.right??1,s.left??0]
  if(key==="change"){s.change=1+Math.floor(Math.random()*3);s.confirm=0}
  if(key==="x")delete s.classification
  if(key==="blind"){s.order=Math.random()>.5?1:0;delete s.guess}
  if(key==="reset"){widgets.delete(keyFor(i))}
  else widgets.set(keyFor(i),s)
  const focus=key==="attempt"?'[data-value*="'+i+':attempt:"]':'[data-value="'+value+'"]'
  redrawWidget(i,focus)
  const box=$("#block"+i)
  if(!box.contains(document.activeElement))box.querySelector("button:not(:disabled)")?.focus({preventScroll:true})
}
function practice(b,i,s={}){
  const sel=(k,d=0)=>s[k]??d
  const action=(k,v,t,c="secondary",attrs="")=>btn("exercise",t,c,[i,k,v].join(":"),attrs)
  const choices=(label,k,items,d=0,disabled=[])=>'<fieldset><legend>'+escapeHTML(label)+'</legend><div class="chips">'+items.map((t,j)=>action(k,j,escapeHTML(t),sel(k,d)===j?"on":"","aria-pressed="+(sel(k,d)===j)+(disabled.includes(j)?" disabled":""))).join("")+'</div></fieldset>'
  const heading=t=>'<h3>'+escapeHTML(t)+'</h3>'
  const panel=t=>'<div class="practice-result" aria-live="polite">'+t+'</div>'
  const text=t=>'<p>'+prose(t)+'</p>'
  let lineIndex=0
  const line=(k,en="")=>renderExample([k,en],lesson,"practice-"+i+"-"+lineIndex++)
  const reveal=(t,label="Reveal answer")=>action("reveal",s.reveal?0:1,s.reveal?"Hide answer":label,"primary compact")+(s.reveal?panel(t):"")
  const table=(headers,rows)=>'<table><thead><tr>'+headers.map(t=>'<th>'+escapeHTML(t)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(t=>'<td>'+prose(t)+'</td>').join("")+'</tr>').join("")+'</tbody></table>'
  const amount=(n,unit)=>["한","두","세"][n]+" "+unit
  const cost=k=>wonAmount(k*1000)
  const money=k=>k?String(k*1000).replace(/000$/,",000")+"원":"0원"
  const x=sel("x"),y=sel("y"),z=sel("z")
  switch(b.kind){
    case "counting":{
      const cups=sel("cups",2),buns=sel("buns",1),total=cups*2+buns
      return choices("Coffee · 2,000 won","cups",["0","1","2","3"],2,buns?[]:[0])+choices("Bun · 1,000 won","buns",["0","1","2","3"],1,cups?[]:[0])+
        table(["Receipt","Items","Amount"],[["Coffee",String(cups),money(cups*2)],["Bread",String(buns),money(buns)],["Total",String(cups+buns),money(total)]])+
        reveal((cups?line("커피 "+amount(cups-1,"잔")+" 주세요."):"")+(buns?line("빵 "+amount(buns-1,"개")+" 주세요."):"")+line("모두 "+cost(total)+"이에요."),"Check count and price")
    }
    case "calendar":{
      const start=["두 시","두 시 반","세 시"],end=["세 시 반","네 시","네 시 반"],span=3+y-x
      return choices("Start","x",["2:00","2:30","3:00"])+choices("Finish","y",["3:30","4:00","4:30"])+
        '<div class="timespan"><span style="left:'+20*x+'%;width:'+20*span+'%"></span></div>'+
        reveal(line("오후 "+start[x]+"부터 "+end[y]+"까지예요.")+line(["","삼십 분","한 시간","한 시간 반","두 시간","두 시간 반"][span]+"이에요.",span*30+" minutes"),"Check time and duration")
    }
    case "places":{
      const names=["역","은행","카페","도서관"]
      return '<div class="campus">'+names.map((t,j)=>action("x",j,(j===x?'<img src="assets/saemi-icon.svg" alt="">':"")+t,j===x?"primary":"secondary",'aria-pressed="'+(j===x)+'"')).join("")+'</div>'+
        choices("What are you doing?","y",["Going there","Already there","Studying there"])+
        panel(line(names[x]+["에 가요.","에 있어요.","에서 공부해요."][y],["Destination","Location","Activity site"][y]))
    }
    case "requests":{
      const order=["김밥 ","물 ","커피 "][x]+amount(y,x?"잔":"줄")+" 주세요."
      return choices("Item","x",["Gimbap","Water","Coffee"])+choices("Quantity","y",["1","2","3"])+choices("Follow-up","z",["Takeaway","Ask for menu","Say thanks"])+
        '<div class="order-art">'+propIcon(x?"cup":"roll").repeat(y+1)+'</div>'+panel(line(order)+line(["포장해 주세요.","메뉴 좀 보여 주세요.","감사합니다."][z])+sentence(order+" "+["포장해 주세요.","메뉴 좀 보여 주세요.","감사합니다."][z]))
    }
    case "meeting":{
      const things=[["세 시","네 시"],["카페 앞","도서관 앞"],["두 명","세 명"]]
      const changes=["","네 시로 바꿀까요?","도서관 앞에서 만나요.","세 명이 갈 거예요."]
      const original=panel(heading("Original plan")+line("세 시에 카페 앞에서 만나요. 두 명이에요.","Three o’clock, outside the café, two people."))
      if(!s.change)return original+action("change",1,"Read the new message","primary")
      const marks=[x,y,z].map((v,j)=>v===Number(s.change===j+1))
      const total=marks.filter(Boolean).length
      return original+heading("New message")+line(changes[s.change])+choices("Time","x",things[0])+choices("Venue","y",things[1])+choices("Group","z",things[2])+
        reveal(heading(lessonTranslation("{count} / 3 details correct").replace("{count}",total))+text(["Check time again.","Check venue again.","Check group again."].filter((_,j)=>!marks[j]).map(lessonTranslation).join(" "))+
          (total===3?line(things[0][x]+"에 "+things[1][y]+"에서 만나요.")+line("커피 "+amount(z+1,"잔")+" 주세요."):""),"Confirm plan")+
        action("reset",1,"Start again","text-btn")
    }
    case "respect":{
      const forms=[["제가 가요.","제가 갑니다."],["교수님께서 가세요.","교수님께서 가십니다."]]
      return choices("Subject","x",["I","Professor"])+choices("Audience","y",["Classmate","Formal group"])+
      table(["Subject","Everyday","Formal"],[["I",...forms[0]],["Professor",...forms[1]]])+panel(line(forms[x][y],(x?"Honor the professor. ":"You are the subject. ")+(y?"Address a formal audience.":"Use everyday polite speech.")))
    }
    case "ability":{
      const hobby=["수영을 ","클라이밍을 "][x]
      return choices("Hobby","x",["Swimming","Climbing"])+choices("What do you mean?","y",["Wish","Skill","Schedule"])+choices("Today","z",["Free","In class"])+
        panel(line([hobby+"배우고 싶어요.",hobby+"할 수 있어요.",z?"수업이 있어서 "+hobby+"못 해요.":"오늘 "+hobby+"할 수 있어요."][y],["I want to learn.","I know how.",z?"I can’t today because of class.":"I have the opportunity today."][y]))
    }
    case "rules":{
      const doIt=sel("yes",1),skip=sel("skip",1)
      const forms=[["사진을 찍","찍어","찍어야","찍으면"],["플래시를 쓰","써","써야","쓰면"],["가방을 맡기","맡겨","맡겨야","맡기면"]][x]
      const noun=forms[0].split(" ")[0]+" "
      return choices("Sign","x",["Camera","Flash","Bag check"])+choices("May visitors do it?","yes",["No","Yes"],1,skip?[]:[0])+choices("May they skip it?","skip",["No","Yes"],1,doIt?[]:[0])+
        panel(!doIt?line(noun+forms[3]+" 안 돼요.","Prohibited"):!skip?line(noun+forms[2]+" 해요.","Required"):line(noun+forms[1]+"도 돼요.","Permitted")+line(noun+"안 "+forms[1]+"도 돼요.","Optional"))
    }
    case "reschedule":{
      const day=["토요일","일요일"][x],place=["열람실","강의실"][y]
      return choices("Original room · unchanged","y",["Reading room","Lecture room"])+choices("New day · 3 p.m.","x",["Saturday","Sunday"])+
        panel(line("금요일에는 수업이 있어서 못 가요. "+day+"로 바꿀까요?")+line("네, "+place+"에서 만나요."))+
        reveal(line("교수님, 모임은 "+day+" 오후 세 시에 시작합니다. 장소는 "+place+"입니다."),"Address the professor")
    }
    case "descriptions":{
      const labels=["Small black","Small white","Large black","Large white"]
      return choices("Size","x",["Small","Large"])+choices("Color","y",["Black","White"])+
        '<div class="shelf">'+labels.map((label,j)=>'<span class="'+(j===2*x+y?"match":"")+'"><img src="assets/bag.svg" alt="" style="height:'+(j<2?32:48)+'px;filter:grayscale(1) brightness('+(j%2?1.55:.45)+')">'+label+'</span>').join("")+'</div>'+
        line("가방이 "+(x?"커요.":"작아요."))+reveal(line((x?"큰":"작은")+(y?" 흰색":" 검은색")+" 가방이에요.",labels[2*x+y]+" bag."),"Make the description")
    }
    case "relative-time":{
      const phrase=["어제 읽은","지금 읽는","내일 읽을"][x],end=["어제 추천했어요.","지금 추천해요.","내일 추천할 거예요."][y]
      return choices("Reading shelf","x",["Finished","In progress","Next up"])+choices("Recommendation","y",["Yesterday","Now","Tomorrow"])+
        panel(line(phrase+" 책을 "+end,["Yesterday I recommended","Right now I’m recommending","Tomorrow I’ll recommend"][y]+" the book "+["I read yesterday.","I’m reading now.","I’ll read tomorrow."][x]))
    }
    case "choices":{
      const names=["나무","별","봄"],nums=[[4,3,5],[8,5,2],[1,3,2]]
      const a=sel("left"),c=sel("right",1),ok=nums[x][a]<nums[x][c]
      return table(["Café","Won","Min","Noise"],names.map((name,j)=>[name,money(nums[0][j]),String(nums[1][j]),String(nums[2][j])]))+
        choices("Claim","x",["Cheaper","Closer","Quieter"])+choices("Subject","left",names,0,[c])+choices("Reference","right",names,1,[a])+
        action("swap",1,"Swap cafés","text-btn")+line(names[a]+" 카페가 "+names[c]+" 카페보다 더 "+["싸요.","가까워요.","조용해요."][x])+
        reveal(text(lessonTranslation(ok?"True. ":"False. ")+nums[x][a]+" "+(ok?"<":">")+" "+nums[x][c]+(x?"":" "+lessonTranslation("thousand won"))),"Check the claim")
    }
    case "experience":return choices("Hike","x",["Wish list","Photo album"])+panel(x?line("등산해 본 적이 있어요?","Have you ever hiked?"):line("등산하고 싶어요?","Do you want to hike?"))+
      choices("Which comes first?","y",["Check weather","Rest after hiking"])+reveal(text(y?"Move the weather check before the hike.":"Yes. Check, hike, then rest.")+line("등산하기 전에 날씨를 확인해요.")+line("등산한 후에 쉬어요."),"Check order")
    case "day-out":{
      const sold=s.update,chosen=sel("show"),drinks=sel("drinks",2),price=chosen?4:6,total=price*2+drinks*3
      const head=table(["Show","Start","Each"],[[sold?"A · Sold out":"A · Photos","2 p.m.","6,000원"],["B · Art","3 p.m.","4,000원"]])
      const pick=choices("Two admissions","show",["A · Photos","B · Paintings"],0,sold?[0]:[1])
      const route=choices("From the station · travel prepaid","route",["Walk · 20 min","Bus · 10 min"])+
        line(sel("route")?"버스로 가요.":"같이 걸어요.",sel("route")?"Let’s take the bus.":"Let’s walk together.")
      if(!sold)return head+pick+line("오후 두 시에 갈까요?")+route+
        table(["Tickets","Two drinks","Left"],[[money(price*2),money(6),money(18-price*2-6)]])+
        action("update",1,"Open ticket update","primary")
      const repair=head+pick+line("표가 매진됐어요.","The photo show has sold out.")
      if(!chosen)return repair+text("Choose the available show before ordering.")
      return repair+line("세 시에 도서관 옆에 있는 전시회에 갈까요?")+
        line("두 시 반에 역 앞에서 만나요.","Let’s meet outside the station at 2:30.")+route+
        table(["Meet","Arrive","Show"],[["2:30",sel("route")?"2:40":"2:50","3:00–4:00"]])+
        choices("Drinks · 3,000 won each","drinks",["0","1","2","3"],2)+
        table(["Tickets","Drinks","Left"],[[money(price*2),money(drinks*3),money(18-total)]])+
        panel((drinks?line("커피 "+amount(drinks-1,"잔")+" 주세요."):"")+line("모두 "+cost(total)+"이에요.","Total spent on tickets and drinks.")+line(cost(18-total)+"이 남아요.",drinks===2?"One drink each. The show ends at four, an hour before closing.":"Check if both friends want a drink."))+action("reset",1,"Plan another day","text-btn")
    }
    case "classify":{
      const [example,prompt,key,explanation]=b.rows[x]
      const options=[...changeGroups,"join"]
      const correct=pronunciationRules[key].group
      const chosen=options[s.classification]
      const feedback=chosen===correct?"Correct. ":"Look again. The answer is "
      return heading("Name the change")+
        choices("Choose an example","x",b.rows.map(row=>row[0]))+
        soundSample(example)+text(prompt)+
        choices("What happens to the target sound?","classification",options.map(id=>grammarText(soundGroups[id].ko)+" · "+lessonTranslation(soundGroups[id].en)),-1)+
        (chosen?panel('<strong>'+escapeHTML(lessonTranslation(feedback)+grammarText(soundGroups[correct].ko)+" · "+lessonTranslation(soundGroups[correct].en))+'</strong>'+
          text(explanation)+ruleLabel(key,true)):"")
    }
    case "sound-lab":
      if(s.order===undefined){
        s.order=Math.random()>.5?1:0
        widgets.set(keyFor(i),s)
      }
      return boundaryLab(x,s,choices,action,reveal)
    default:{
      const [,prompt,k,why]=b.rows[x]
      return choices("Choose a cue","x",b.rows.map(r=>r[0]))+panel(text(prompt))+reveal(line(k,why),"Check your prediction")
    }
  }
}

// A practice comparison, deliberately ungraded. Both transcripts remain available without a voice.
function boundaryLab(x,s,choices,action,reveal){
  const cases=[
    ["꽃","Pause","꽃","The final ㅊ closes as an unreleased ㄷ sound."],
    ["꽃이","Particle 이","꽃 + 이","The original ㅊ moves to the start of 이. This is linking. The identity of the sound stays the same."],
    ["꽃잎","Noun 잎","꽃 + 잎","Insert ㄴ before 잎. The first final ㅊ closes as ㄷ, then becomes ㄴ before the new nasal. The last ㅍ closes as ㅂ."],
    ["꽃잎이","Compound + 이","꽃 + 잎 + 이","The added ㄴ still turns the first final from a ㄷ sound into ㄴ. The original ㅍ of 잎 now links to 이."],
    ["읽다","Dictionary","읽 + 다","Only ㄱ remains of ㄺ and ㄷ becomes tense."],
    ["읽고","Ending 고","읽 + 고","A verb stem ending in ㄺ keeps ㄹ before ㄱ. The next consonant is tense."],
    ["읽는","Modifier 는","읽 + 는","The cluster reduces. Before ㄴ the resulting ㄱ sounds like ㅇ."],
    ["읽어요","Ending 어요","읽 + 어요","Keep ㄹ below the first vowel. Start the second syllable with ㄱ."]
  ]
  const [k,label,boundary,why]=cases[x]
  const prompts=s.order?["꽃잎","꽃이"]:["꽃이","꽃잎"]
  const answer=prompts.indexOf("꽃잎")
  const comparison=prompts.map((v,j)=>'<p>'+(j?"B":"A")+' · '+word(v)+(v==="꽃잎"?" · petal":" · flower + subject")+'</p>'+guideLine(v,true)).join("")
  return choices("What follows?", "x",cases.map(r=>r[0]))+
    '<div class="boundary">'+propIcon(x<4?x===2||x===3?"petal":"flower":"book")+'<div><b>'+label+'</b><p lang="ko">'+boundary+'</p></div>'+word(k)+'</div>'+
    reveal(guideLine(k,true)+'<p>'+prose(why)+'</p>',"Reveal pronunciation")+
    '<h3>Flower or petal?</h3><p>Listen to A and B. Which one names a petal? Predict first, then reveal both readings. This practice is unscored.</p><div class="chips">'+
    prompts.map((v,j)=>btn("listenOnly",icon("sound",17)+(j?"B":"A"),"primary","",'data-clip="'+v+'"')).join("")+action("blind",1,"Shuffle","secondary")+
    '</div>'+choices("Which means petal?","guess",["A","B"],-1)+
    (s.guess===undefined?'<details><summary>Use written forms instead'+icon("down",16)+'</summary><p>A · '+word(prompts[0])+'　 B · '+word(prompts[1])+'</p></details>':
      '<div class="practice-result" aria-live="polite"><p>'+lessonTranslation(s.guess===answer?"That’s the petal. ":"Listen for the added nasal sound. ")+lessonTranslation((answer?"B":"A")+" is the compound with two roots.")+'</p>'+comparison+'</div>')
}
// Small editable vector illustrations. Korean labels stay in the document for speech and accessibility.
const props={
  cup:'<path d="M56 32Q82 28 75 45Q72 52 56 51" fill="none"/><path d="M13 26h49v18q-3 22-24 22T13 44Z" fill="#f9ffff"/><ellipse cx="37.5" cy="27" rx="24" ry="6" fill="#a76d43"/><path d="M30 18q-5-4 0-10m13 10q-5-4 0-10" fill="none"/><path d="M34 45q-7-7-9 1t9 12q12-5 10-12t-10-1" fill="#ff9785" stroke="none"/>',
  book:'<path d="M14 17Q9 18 9 27v34q0 6 6 6h49V19Z" fill="#168776"/><path d="M13 59V11h55v48Z" fill="#f9f6df"/><path d="M14 12Q26 6 41 15q15-9 29-3v44q-16-4-29 4-13-8-27-4Z" fill="#fffbee"/><path d="M41 15v45M21 25l12 2m-12 8 12 2m16-10 13-3M49 37l13-3" stroke="#aa9069"/>',
  pen:'<g transform="rotate(36 40 40)"><rect x="30" y="6" width="20" height="58" rx="5" fill="#ffae83"/><path d="M30 16h20v43L40 75 30 59Z" fill="#ffd964"/><path d="M30 59h20L40 75Z" fill="#fde6b6"/><path d="M40 22v32M38 70h4"/></g>',
  clock:'<circle cx="40" cy="40" r="33" fill="#8acfe2"/><circle cx="40" cy="40" r="26" fill="#fffcf2"/><path d="M40 21v19l14 6" fill="none" stroke-width="4"/><circle cx="40" cy="40" r="3" fill="#f29c4b"/>',
  day:'<rect x="9" y="15" width="62" height="54" rx="8" fill="#fffef1"/><path d="M9 32h62V21q0-6-7-6H16q-7 0-7 6Z" fill="#f89077"/><path d="M24 9v12M56 9v12M24 48l11 10 20-19" fill="none" stroke-width="5"/>',
  card:'<rect x="5" y="17" width="70" height="46" rx="6" fill="#fffced"/><rect x="13" y="26" width="23" height="29" rx="4" fill="#b5e3f4"/><circle cx="25" cy="36" r="6" fill="#ffbb59"/><path d="M17 51q8-15 16 0M45 31h21M45 41h15M45 51h10" fill="none"/>',
  note:'<path d="M16 45V18l44-9v41M17 30l43-10" fill="none" stroke-width="5"/><ellipse cx="12" cy="51" rx="10" ry="8" fill="#75c7d7"/><ellipse cx="53" cy="57" rx="12" ry="9" fill="#ffaf72"/>',
  shop:'<path d="M11 25h58v42H11Z" fill="#fff4ce"/><path d="M5 30l9-18h52l9 18q-5 13-14 3-6 10-14 0-7 10-14 0-8 10-14 0-10 10-14-3Z" fill="#ff9276"/><path d="M20 44h17v23H20zm26 0h15v14H46Z" fill="#89d5e1"/>',
  train:'<rect x="14" y="7" width="52" height="58" rx="12" fill="#ffd465"/><path d="M21 19h38v22H21ZM40 19v22" fill="#cbebf0"/><path d="M22 64l-5 8m41-8 5 8"/><circle cx="26" cy="53" r="5" fill="white"/><circle cx="54" cy="53" r="5" fill="white"/>',
  bun:'<path d="M6 52C3 5 67-1 74 50q-1 15-34 16Q6 66 6 52Z" fill="#ffbd68"/><path d="M16 28q12-4 16 7m-2-17q11-4 16 8m0-9q10-1 13 8" stroke="#fff1be" stroke-width="6" fill="none"/>',
  roll:'<path d="M11 44l34-27q23-11 28 18l-33 29Z" fill="#305e53"/><circle cx="27" cy="51" r="19" fill="#fdf7dd" stroke-width="5"/><path d="M19 41h14v13H19Z" fill="#ffb036"/><path d="M32 48l3 7-7 5" fill="#ed7866" stroke="#ed7866"/>',
  camera:'<path d="M8 25h13l6-10h26l7 10h12v39H8Z" fill="#73c7c4"/><circle cx="40" cy="44" r="16" fill="#fff"/><circle cx="40" cy="44" r="10" fill="#5584a0"/><path d="M60 32h5" stroke="white" stroke-width="5"/>',
  flower:'<g fill="#ffa0ab">'+[0,72,144,216,288].map(r=>'<ellipse cx="40" cy="24" rx="14" ry="18" transform="rotate('+r+' 40 40)"/>').join("")+'<circle cx="40" cy="40" r="11" fill="#ffdb6d"/></g>',
  petal:'<path d="M24 67Q5 2 48 11l1 10 9-8Q84 51 24 67Z" fill="#ffa0ab"/><path d="M24 67l15-25" stroke="#dc687b"/>',
  soup:'<ellipse cx="40" cy="38" rx="34" ry="9" fill="#f6bc69"/><path d="M6 38q7 34 34 30t34-30q-29 15-68 0Z" fill="#fafdf6"/><path d="M25 23q-5-4 0-10m15 10q-5-5 0-15m15 15q-5-4 0-10" stroke="#af8364" fill="none"/>',
  hill:'<circle cx="58" cy="20" r="11" fill="#ffd067"/><path d="M5 64L34 12l17 32 9-11 15 31Z" fill="#82c686"/><path d="M22 34l12-22 12 22-12-6Z" fill="white"/>',
  ticket:'<path d="M6 17h68v15a8 8 0 0 0 0 16v15H6V48a8 8 0 0 0 0-16Z" fill="#fbc367"/><path d="M54 18v44" stroke-dasharray="4 5"/><path d="M30 23l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="#fff6cd"/>'
}
function propIcon(name){
  return props[name]?'<svg class="prop" aria-hidden="true" viewBox="0 0 80 80" stroke="#594432" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+props[name]+'</svg>':'<img class="prop" src="assets/'+name+'.svg" alt="">'
}
function sceneStrip(){
  if(!lesson.scene)return ""
  return '<div class="scene-strip">'+lesson.scene.map(([art,k,en])=>speakBtn(k,propIcon(art)+'<strong lang="ko">'+escapeHTML(k)+'</strong><span>'+escapeHTML(en)+'</span>',"scene-word","Hear ", 'aria-description="'+attr(en)+'"')).join("")+'</div>'
}
