// A recording on the lesson takes priority over the selected Korean system voice.
const synth=window.speechSynthesis
// Give isolated letters a consistent reading, including in generated syllable diagrams.
const letterSpeech={
  "ㄱ":"기역","ㄲ":"쌍기역","ㄴ":"니은","ㄷ":"디귿","ㄸ":"쌍디귿","ㄹ":"리을","ㅁ":"미음",
  "ㅂ":"비읍","ㅃ":"쌍비읍","ㅅ":"시옷","ㅆ":"쌍시옷","ㅇ":"이응","ㅈ":"지읒","ㅉ":"쌍지읒",
  "ㅊ":"치읓","ㅋ":"키읔","ㅌ":"티읕","ㅍ":"피읖","ㅎ":"히읗",
  "ㄳ":"기역 시옷","ㄵ":"니은 지읒","ㄶ":"니은 히읗","ㄺ":"리을 기역","ㄻ":"리을 미음",
  "ㄼ":"리을 비읍","ㄽ":"리을 시옷","ㄾ":"리을 티읕","ㄿ":"리을 피읖","ㅀ":"리을 히읗","ㅄ":"비읍 시옷"
}
for(const [i,vowel] of [...hangulVowels].entries()){
  letterSpeech[vowel]=String.fromCharCode(0xc544+i*28) // Silent ㅇ + vowel
}
const settings=loadLocal("audio",{rate:1,voice:""})
const rates=[0.6,0.8,1,1.2]
const voices=()=>synth?.getVoices().filter(v=>/^ko([-_]|$)/i.test(v.lang))||[]
// Some browsers populate voices only after the first request.
synth?.getVoices()
let activeAudio=null, audioToken=0, playingButton, speechTimer
let pendingVoiceRetry=null
function setDialoguePlaying(button,playing){
  button.setAttribute("aria-pressed",String(playing))
  button.innerHTML=icon(playing?"close":"play",16)+escapeHTML(lessonTranslation(playing?"Stop dialogue":"Play all"))
}
let speakingTurn=null
function setSpeakingTurn(row){
  speakingTurn?.removeAttribute("data-speaking")
  speakingTurn=row
  speakingTurn?.setAttribute("data-speaking","")
}
function playExchange(rows,button){
  if(playingButton===button){stopSound();return}
  const turns=button.closest(".block").querySelectorAll(".dialogue,.example")
  function turn(i){
    if(i===rows.length||!button.isConnected)return
    playKorean(rows[i][1],button,()=>turn(i+1),turns[i])
  }
  turn(0)
}
function stopSound(){
  setSpeakingTurn(null)
  if(pendingVoiceRetry)synth?.removeEventListener?.("voiceschanged",pendingVoiceRetry)
  pendingVoiceRetry=null
  ++audioToken
  clearTimeout(speechTimer)
  if(playingButton?.dataset.action==="playExchange")setDialoguePlaying(playingButton,false)
  playingButton?.classList.remove("playing")
  playingButton=null
  if(activeAudio instanceof Audio){activeAudio.pause();activeAudio.removeAttribute("src")}
  else if(activeAudio)synth?.cancel()
  activeAudio=null
}
function playKorean(text,button,onEnded,row=null){
  const same=playingButton===button
  stopSound()
  if(same){$("#status").classList.remove("show");return}
  $("#status").classList.remove("show")
  // Course-wide word cards can belong to a different lesson from the current one.
  const id=button.closest("[data-lesson]")?.dataset.lesson
  const owner=id?window.HARU_LESSONS.find(l=>l.id===id):lesson
  const transcript=button.dataset.action==="listenOnly"||button.closest(".reading-guide[open]")?"":guideLine(text,false,false,owner)
  if(transcript&&!$("#dialog").open)notify(btn("dismiss",icon("close",18),"ico dismiss","","aria-label=\"Dismiss pronunciation\"")+transcript,6500)
  const token=audioToken
  playingButton=button
  button.classList.add("playing")
  if(button.dataset.action==="playExchange")setDialoguePlaying(button,true)
  function done(){
    if(token!==audioToken)return
    clearTimeout(speechTimer)
    setSpeakingTurn(null)
    button.classList.remove("playing")
    playingButton=activeAudio=null
    if(button.dataset.action==="playExchange")setDialoguePlaying(button,false)
    onEnded?.()
  }
  function unavailable(){
    if(token!==audioToken)return
    stopSound()
    if($("#dialog").open){
      let status=$("#dialog .sound-error")
      if(!status){status=document.createElement("p");status.className="sound-error wrong";status.setAttribute("role","status");$("#dialog").append(status)}
      status.textContent=lessonTranslation("No playable Korean voice was found. Try another browser or install a Korean system voice.")
      return
    }
    notify(transcript+'Korean audio unavailable. '+btn("help","Set up a voice","text-btn"),8000)
  }
  const attempted=new Set()
  let waitedForVoices=false
  function speak(){
    if(token!==audioToken)return
    if(!synth||!window.SpeechSynthesisUtterance)return unavailable()
    try{
      const list=voices().filter(voice=>!attempted.has(voice.voiceURI))
      const v=list.find(v=>settings.voice&&v.voiceURI===settings.voice)
        ||list.find(v=>/google/i.test(v.name)||/google/i.test(v.voiceURI))
        ||list.find(v=>v.localService)||list[0]
      if(!v){
        if(synth.getVoices().length||waitedForVoices)return unavailable()
        waitedForVoices=true
        const retry=()=>{
          clearTimeout(speechTimer)
          synth.removeEventListener?.("voiceschanged",retry)
          pendingVoiceRetry=null
          speak()
        }
        pendingVoiceRetry=retry
        synth.addEventListener?.("voiceschanged",retry)
        speechTimer=setTimeout(retry,450)
        return
      }
      const msg=new SpeechSynthesisUtterance(owner.speech?.[text]||letterSpeech[text]||text)
      msg.lang="ko-KR"
      msg.voice=v
      attempted.add(v.voiceURI)
      msg.rate=settings.rate
      const current=()=>token===audioToken&&activeAudio===msg
      function tryNext(){
        if(!current())return
        clearTimeout(speechTimer)
        setSpeakingTurn(null)
        activeAudio=null
        synth.cancel()
        speak()
      }
      msg.onend=()=>{if(current())done()}
      msg.onerror=tryNext
      activeAudio=msg
      speechTimer=setTimeout(tryNext,5500)
      msg.onstart=()=>{
        if(!current())return
        setSpeakingTurn(row)
        clearTimeout(speechTimer)
        speechTimer=setTimeout(unavailable,Math.max(30000,text.length*1100/settings.rate))
      }
      try{synth.speak(msg)}catch{tryNext()}
    }catch{unavailable()}
  }
  const written=owner.speech?.[text]||letterSpeech[text]||text
  const src=settings.recordings!==false&&(owner.audio?.[text]||courseRecordings[written]||courseRecordings[written.replace(/[.!?]$/u,"")])
  if(!src)return speak()
  const clip=activeAudio=new Audio(src)
  clip.playbackRate=settings.rate
  clip.onended=()=>{if(activeAudio===clip)done()}
  clip.onplaying=()=>{if(activeAudio===clip)setSpeakingTurn(row)}
  const fallback=()=>{
    if(token!==audioToken||activeAudio!==clip)return
    activeAudio=null
    setSpeakingTurn(null)
    speak()
  }
  clip.onerror=fallback
  clip.play().catch(fallback)
}
function renderSound(){
  $("#audio").innerHTML=icon("headphones",21)+'<span>Audio</span>'+(settings.rate===1?'':'<b>'+settings.rate+'×</b>')+icon('down',16)
  const voiceList=voices()
  $("#soundPanel").innerHTML='<strong>Playback speed</strong><div class="rate">'+rates.map(r=>btn("rate",r+"×",settings.rate===r?"on":"",r,"aria-pressed="+(settings.rate===r))).join("")+'</div>'+
    (voiceList.length?'<label for="voice">Korean voice</label><div class="select"><select id="voice"><option value="">Automatic (prefer Google)</option>'+voiceList.map(v=>'<option value="'+attr(v.voiceURI)+'" '+(settings.voice===v.voiceURI?'selected':'')+'>'+escapeHTML(v.name)+'</option>').join("")+'</select>'+icon("down",16)+'</div>':'<p class="small">No Korean TTS voice is available. Bundled recordings can still play.</p>')+
    btn("recordings",settings.recordings===false?"Use recorded clips":"Recorded clips first","secondary","","aria-pressed="+(settings.recordings!==false))+
    btn("guides",icon(settings.guides?"check":"book",17)+(settings.guides?"Hide sound guides":"Show sound guides"),"text-btn","","aria-pressed="+!!settings.guides)+
    '<div class="spread">'+speakBtn(lesson.korean,icon("sound",18)+"Test audio","text-btn")+btn("help","Help","text-btn")+'</div>'
  translateView($("#audio"))
  translateView($("#soundPanel"))
}
function soundPanel(open){
  $("#soundPanel").hidden=!open
  $("#audio").setAttribute("aria-expanded",open)
  if(open)renderSound()
}
function audioHelp(){
  $("#status").classList.remove("show")
  modal("Hear the Korean",'<p>Tap Korean text for one word, or the speaker beside an example for the whole sentence. Tap again to stop. Open Audio to adjust the speed.</p>'+
    '<h3>Read the sound</h3><p>Open Pronunciation or enable Show sound guides under Audio. Brackets show a reading in Hangul. Select a rule label for the explanation in Unit 23. Guides omit pitch and vowel length. Pace and word boundaries can vary by voice.</p><h3>If you hear nothing</h3><p>Bundled recordings play first. For other text, the course tries the selected Korean voice or an available Korean voice on your device. To use device speech for every line, turn off Recorded clips first.</p>'+
    '<p><strong>On a Mac</strong>, search System Settings for “System voice”, open the voice list and download a Korean voice. On a phone, look for speech or text-to-speech in accessibility settings.</p>'+
    '<p>Reopen the page, then try the sound check. Some voices require a connection.</p>'+
    speakBtn(lesson.korean,icon("sound")+"Test Korean audio","primary"))
}
synth?.addEventListener?.("voiceschanged",()=>{if(!$("#soundPanel").hidden)renderSound()})
