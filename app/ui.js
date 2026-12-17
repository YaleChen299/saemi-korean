// Small local SVG set. Buttons and audio labels all use the same accessible controls.
const $ = selector => document.querySelector(selector)
// Unicode order used for both syllable diagrams and vowel playback.
const hangulVowels="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
const icons = {
  system:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-4 0h8"/>',
  light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  dark:'<path d="M20.8 13.1A9 9 0 0 1 10.9 3.2a9 9 0 1 0 9.9 9.9Z"/>',
  book:'<path d="M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15"/>',
  cards:'<rect x="7" y="6" width="14" height="15" rx="2.5"/><path d="M3 16V5a3 3 0 0 1 3-3h10M11 11h6m-6 4h4"/>',
  quiz:'<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="8" y="2" width="8" height="5" rx="2" fill="var(--surface)"/><path d="m8.5 14 2.5 2.5 5-5"/>',
  headphones:'<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  down:'<path d="m6 9 6 6 6-6"/>',bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/>',
  level:'<path stroke-width="3" d="M5 19v-3m7 3v-8m7 8V5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  person:'<circle cx="12" cy="7" r="3.5"/><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  check:'<path d="m5 12 4.5 4.5L19 7"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
  bulb:'<path d="M9 18v-2c0-2-4-3-4-8a7 7 0 0 1 14 0c0 5-4 6-4 8v2zm1 3h4M12 17v-6m-2-2 2 2 2-2"/>',
  swap:'<path d="M4 7h16l-4-4M20 17H4l4 4"/>',refresh:'<path d="M20 10A8 8 0 1 0 19 16M20 4v6h-6"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15.3 15.3 5.2 5.2"/>',
  award:'<circle cx="12" cy="9" r="7"/><path d="m7 14-1 8 6-3 6 3-1-8m-8-5 2 2 4-4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
  equals:'<path d="M5 9h14M5 15h14"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', play:'<path d="M7 4 20 12 7 20Z" fill="currentColor"/>'
}
function icon(name,size=20){
  return '<svg class="icon" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
}
const attr = escapeHTML
function btn(action,html,cls="",value="",attrs=""){
  return '<button type="button" class="'+cls+'" data-action="'+action+'" data-value="'+attr(value)+'" '+attrs+'>'+html+'</button>'
}
function speakBtn(text,html,cls="",label="Hear ",attrs=""){
  return btn("say",html,cls+" speak",text,'aria-label="'+attr(label+text)+'" title="'+attr(label+text)+'" '+attrs)
}
function word(k,cls=""){
  return speakBtn(k,escapeHTML(k), "word "+cls+(/^[ㄱ-ㅎㅏ-ㅣ]$/.test(k)?" jamo-chip":""),"Hear ",'lang="ko"')
}
function koreanTokens(html,render){
  return html.replace(/([가-힣ㄱ-ㅎㅏ-ㅣ]+)((?:[.,!?;:…。，、！？：；)）\]】》」』”’]|&quot;|&#39;)+)?/gu,(_,k,ending)=>
    ending?'<span class="word-ending">'+render(k)+ending+'</span>':render(k))
}
function prose(text,playable=true,renderWord=word){
  return String(lessonTranslation(text)).split("**").map((part,i)=>{
    let html = koreanTokens(escapeHTML(part),k=>playable?renderWord(k):'<span lang="ko">'+escapeHTML(k)+'</span>')
    return i%2 ? "<strong>"+html+"</strong>" : html
  }).join("")
}
const listen = (k, size=20) => speakBtn(k,icon("sound",size),"ico listen")
const sentence = k => speakBtn(k, icon("sound",19)+"Play sentence","primary compact","Play sentence · ")
const tagline = text => '<div class="tagline">'+escapeHTML(text)+'</div>'
const panel = html => '<div class="panel">'+html+'</div>'
function notify(html, duration=4200){
  clearTimeout(notify.timer)
  $("#status").innerHTML=html
  translateView($("#status"))
  $("#status").classList.add("show")
  notify.timer=setTimeout(()=>{$("#status").classList.remove("show");$("#status").replaceChildren()},duration)
}
function modal(title,html){
  const d=$("#dialog")
  d.innerHTML='<div class="heading"><h2 id="dialogTitle">'+escapeHTML(title)+'</h2>'+btn("close",icon("close"),"ico","","aria-label='Close'")+'</div>'+html
  translateView(d)
  if(!d.open)d.showModal()
}
const sessionValues=new Map()
function loadLocal(key,fallback){
  if(sessionValues.has(key))return JSON.parse(sessionValues.get(key))
  try{return JSON.parse(localStorage.getItem("haru:"+key))??fallback}catch{return fallback}
}
function persist(key,value){
  const data=JSON.stringify(value)
  try{
    localStorage.setItem("haru:"+key,data)
    sessionValues.delete(key)
  }catch{
    sessionValues.set(key,data)
    if(!persist.warned){notify("This browser only keeps progress for this visit.");persist.warned=true}
  }
}
