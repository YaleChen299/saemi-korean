// Native selects support touch and keyboard input. Each SVG path is one pen stroke.
const hangulComposer=(()=>{
  const initials="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",finals=" ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"
  const strokes={
    ㄱ:["M18 20H62V65"],ㄴ:["M20 16V60H65"],ㄷ:["M20 18H65","M20 18V61H65"],
    ㄹ:["M18 16H61V37","M18 37H61","M18 37V61H65"],ㅁ:["M19 16V61","M19 16H61V61","M19 61H61"],
    ㅂ:["M19 15V62","M61 15V62","M19 38H61","M19 62H61"],
    ㅅ:["M41 16Q39 41 16 62","M38 32Q48 50 64 62"],ㅇ:["M40 15A24 24 0 1 0 40.1 15"],
    ㅈ:["M17 18H62Q46 44 17 63","M41 41L64 63"],ㅊ:["M34 8L46 13","M17 24H62Q45 48 17 65","M41 44L64 65"],
    ㅋ:["M18 17H62V65","M18 39H62"],ㅌ:["M18 16H63","M18 37H59","M18 16V61H64"],
    ㅍ:["M13 20H68","M26 20V58","M54 20V58","M12 59H68"],ㅎ:["M33 9L46 14","M14 22H66","M40 30A17 17 0 1 0 40.1 30"],
    ㅏ:["M32 9V70","M32 38H59"],ㅑ:["M32 9V70","M32 28H59","M32 49H59"],
    ㅓ:["M19 39H49","M49 9V70"],ㅕ:["M19 27H49","M19 48H49","M49 9V70"],
    ㅗ:["M40 19V51","M10 51H70"],ㅛ:["M29 19V51","M51 19V51","M10 51H70"],
    ㅜ:["M10 28H70","M40 28V63"],ㅠ:["M10 28H70","M29 28V63","M51 28V63"],
    ㅡ:["M10 40H70"],ㅣ:["M40 9V70"]
  }
  const text=(en,zh)=>explanationLanguage==="zh-Hans"?zh:en
  function select(name,title,letters){
    return '<label>'+title+' <select name="'+name+'">'+[...letters].map(k=>'<option value="'+k+'">'+(k===" "?text("None","无"):k)+'</option>').join("")+'</select></label>'
  }
  function result(root){
    const value=k=>root.querySelector('[name="'+k+'"]').value
    const i=value("initial"),v=value("vowel"),f=value("final")
    const syllable=String.fromCharCode(0xac00+(initials.indexOf(i)*21+hangulVowels.indexOf(v))*28+finals.indexOf(f))
    const placement="ㅗㅛㅜㅠㅡ".includes(v)?text("The vowel sits below the initial.","元音在声母下方。"):
      "ㅘㅙㅚㅝㅞㅟㅢ".includes(v)?text("The vowel extends below and to the right.","复合元音占据下方和右侧。"):text("The vowel sits to the right.","元音在声母右侧。")
    root.querySelector("output").innerHTML='<strong lang="ko">'+syllable+'</strong> '+listen(syllable)+'<p>'+placement+(f===" "?"":text(" The final goes underneath.","收音写在整个音节底部。"))+'</p>'
  }
  function draw(root){
    const letter=root.querySelector('[name="stroke"]').value
    root.querySelector(".stroke-guide").innerHTML=strokes[letter].map((d,i)=>'<svg viewBox="0 0 80 80" role="img" aria-label="'+letter+' '+(i+1)+'">'+strokes[letter].slice(0,i).map(p=>'<path class="past" d="'+p+'"/>').join("")+'<path class="ink" pathLength="1" style="animation-delay:'+i*.55+'s" d="'+d+'"/><text x="3" y="12">'+(i+1)+'</text></svg>').join("")
  }
  function html(){
    return '<div class="composer"><h3>'+text("Build a syllable","拼一个音节")+'</h3><p>'+text("Start with 가. Change the vowel to ㅗ, then add ㄴ at the bottom. Read each block before playing it.","先读 가，把元音换成 ㅗ，再添上收音 ㄴ。每拼一个音节，先读一遍，再听读音。")+'</p><div class="chips">'+select("initial",text("Initial","声母"),initials)+select("vowel",text("Vowel","元音"),hangulVowels)+select("final",text("Final","收音"),finals)+'</div><output aria-live="polite"><strong lang="ko">가</strong> '+listen("가")+'</output><details><summary>'+text("Practice stroke order","练习笔顺")+icon("down",16)+'</summary><p>'+text("Trace each highlighted stroke in sequence.","按编号依次写出每格中颜色较深的一笔。")+'</p>'+select("stroke",text("Letter","字母"),Object.keys(strokes).join(""))+btn("drawStrokes",text("Replay strokes","重看笔顺"),"text-btn")+'<div class="stroke-guide"></div></details></div>'
  }
  document.addEventListener("change",e=>{const root=e.target.closest(".composer");if(root){stopSound();e.target.name==="stroke"?draw(root):result(root)}})
  document.addEventListener("toggle",e=>{if(e.target.open&&e.target.closest(".composer"))draw(e.target.closest(".composer"))},true)
  return {html,draw}
})()
