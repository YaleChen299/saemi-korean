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
  const mixed={ㅘ:"ㅗㅏ",ㅙ:"ㅗㅐ",ㅚ:"ㅗㅣ",ㅝ:"ㅜㅓ",ㅞ:"ㅜㅔ",ㅟ:"ㅜㅣ",ㅢ:"ㅡㅣ"}
  function select(name,title,letters,selected){
    const options=[...letters].map(k=>'<option value="'+k+'"'+(k===selected?' selected':'')+'>'+ (k===" "?text("None","无"):k)+'</option>').join("")
    return '<label>'+title+'<select name="'+name+'">'+options+'</select></label>'
  }
  function layout(initial,vowel,final){
    const compound=mixed[vowel]
    const below="ㅗㅛㅜㅠㅡ".includes(vowel)
    const shape=compound?"mixed":below?"stacked":"side"
    const cell=(position,letter)=>'<span class="cell-'+position+'">'+letter+'</span>'
    const parts=cell("initial",initial)+(compound?cell("below",compound[0])+cell("right",compound[1]):cell(below?"below":"right",vowel))
    return '<span aria-hidden="true" class="block-layout '+shape+(final===" "?"":" with-final")+'">'+parts+(final===" "?"":cell("final",final))+'</span>'
  }
  function result(initial,vowel,final){
    const syllable=String.fromCharCode(0xac00+(initials.indexOf(initial)*21+hangulVowels.indexOf(vowel))*28+finals.indexOf(final))
    const position=mixed[vowel]?text("Vowel below and to the right","元音写在初声的下方和右侧"):
      "ㅗㅛㅜㅠㅡ".includes(vowel)?text("Vowel below","元音在下"):text("Vowel on the right","元音在右")
    return '<div class="composition-line">'+layout(initial,vowel,final)+icon("equals",18)+'<strong lang="ko">'+syllable+'</strong>'+listen(syllable)+'</div><small>'+position+(final===" "?"":text(" · final at the bottom"," · 收音在最下方"))+'</small>'
  }
  function draw(root){
    const letter=root.querySelector('[name="stroke"]').value
    const paths=strokes[letter]
    root.querySelector(".stroke-guide").innerHTML=paths.map((d,i)=>{
      const [,x,y]=d.match(/^M([\d.]+) ([\d.]+)/)
      const background=paths.map((p,j)=>'<path class="'+(j<i?'past':'outline')+'" d="'+p+'"/>').join("")
      const title=text('Stroke '+(i+1)+' of '+paths.length,'第 '+(i+1)+' 笔，共 '+paths.length+' 笔')
      return '<svg viewBox="0 0 80 80" role="img" aria-label="'+letter+' · '+title+'">'+background+'<path class="ink" pathLength="1" style="animation-delay:'+i*.65+'s" d="'+d+'"/><circle class="stroke-start" cx="'+x+'" cy="'+y+'" r="3"/><text x="4" y="12">'+(i+1)+'</text></svg>'
    }).join("")
  }
  function html(b){
    const [initial,vowel,final=" "]=syllableLetters(b.start)
    const selected={initial,vowel,final}
    const tile=k=>'<button type="button" data-letter="'+k+'" aria-pressed="'+(selected[b.focus]===k)+'">'+(k===" "?text("No final","去掉收音"):k)+'</button>'
    return '<div class="syllable-workshop" data-part="'+b.focus+'"><h3>'+text("Build a syllable","拼一个音节")+'</h3><p>'+escapeHTML(lessonTranslation(b.prompt))+'</p>'+
      '<p class="tile-instruction">'+text("Tap a tile or drag it onto the block.","点选字母，或把它拖到下方的拼字区。")+'</p><div class="letter-tiles">'+[...b.tiles].map(tile).join("")+'</div>'+
      '<output aria-live="polite">'+result(initial,vowel,final)+'</output><div class="letter-fields">'+select("initial",text("Initial","首辅音"),initials,initial)+select("vowel",text("Vowel","元音"),hangulVowels,vowel)+select("final",text("Final (batchim)","收音"),finals,final)+'</div>'+
      '<details><summary>'+text("Practice stroke order","练习笔顺")+icon("down",16)+'</summary><p>'+text("Start at the dot in each box. Follow the dark stroke, then lift your pen before the next number.","从每格的圆点起笔，跟着深色笔画写。写完一笔，抬笔再写下一格。")+'</p><div class="stroke-controls">'+select("stroke",text("Letter","字母"),Object.keys(strokes).join(""),b.stroke)+btn("drawStrokes",text("Replay strokes","重看笔顺"),"text-btn")+'</div><div class="stroke-guide"></div></details></div>'
  }
  function update(root,field){
    stopSound()
    const get=name=>root.querySelector('[name="'+name+'"]')
    root.querySelector("output").innerHTML=result(get("initial").value,get("vowel").value,get("final").value)
    for(const tile of root.querySelectorAll("[data-letter]"))tile.setAttribute("aria-pressed",tile.dataset.letter===get(root.dataset.part).value)
    if(strokes[field.value]){
      get("stroke").value=field.value
      if(root.querySelector("details").open)draw(root)
    }
  }
  function apply(tile){
    const root=tile.closest(".syllable-workshop"),field=root.querySelector('[name="'+root.dataset.part+'"]')
    field.value=tile.dataset.letter
    update(root,field)
  }
  document.addEventListener("change",e=>{
    const root=e.target.closest(".syllable-workshop")
    if(root)e.target.name==="stroke"?draw(root):update(root,e.target)
  })
  document.addEventListener("toggle",e=>{
    const root=e.target.closest(".syllable-workshop")
    if(root&&e.target.open)draw(root)
  },true)
  // Buttons retain normal click and keyboard activation. A drag commits on release inside the board.
  let drag=null
  document.addEventListener("click",e=>{
    const tile=e.target.closest(".letter-tiles [data-letter]")
    if(tile){
      if(tile.dataset.dragged && e.detail){delete tile.dataset.dragged;return}
      apply(tile)
    }
  })
  document.addEventListener("pointerdown",e=>{
    const tile=e.target.closest(".letter-tiles [data-letter]")
    if(!tile||!e.isPrimary||e.button!==0)return
    delete tile.dataset.dragged
    drag={tile,id:e.pointerId,x:e.clientX,y:e.clientY,board:tile.closest(".syllable-workshop").querySelector("output")}
    tile.setPointerCapture(e.pointerId)
  })
  function overBoard(e){
    const r=drag.board.getBoundingClientRect()
    return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
  }
  document.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.tile.dataset.dragged&&Math.hypot(dx,dy)<6)return
    drag.tile.dataset.dragged="true"
    drag.tile.style.transform='translate('+dx+'px,'+dy+'px)'
    drag.board.classList.toggle("drop-ready",overBoard(e))
  })
  function endDrag(e){
    if(!drag||drag.id!==e.pointerId)return
    if(e.type==="pointerup"&&drag.tile.dataset.dragged&&overBoard(e))apply(drag.tile)
    drag.tile.style.removeProperty("transform")
    drag.board.classList.remove("drop-ready")
    drag=null
  }
  for(const event of ["pointerup","pointercancel","lostpointercapture"])document.addEventListener(event,endDrag)
  return {html,draw}
})()
