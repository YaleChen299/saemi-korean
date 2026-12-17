// Optional speaking practice. The active session and microphone recording live only in this dialog.
const dialoguePractice=(()=>{
  let timer,session,recorder,trackStream,recordURL,micRequest=0
  const dialog=()=>$("#dialog")
  const field=name=>dialog().querySelector('[name="'+name+'"]')
  const label=(en,zh)=>escapeHTML(explanationLanguage==="zh-Hans"?zh:en)
  function releaseMic(){
    micRequest++
    if(recorder?.state==="recording")recorder.stop()
    trackStream?.getTracks().forEach(track=>track.stop())
    trackStream=null
  }
  function close(){
    if(!session)return
    session=null
    clearTimeout(timer)
    stopSound()
    releaseMic()
    if(recordURL)URL.revokeObjectURL(recordURL)
    recordURL=null
  }
  function open(rows){
    close();stopSound()
    session={rows,index:0}
    const options=rows.map((_,i)=>'<option value="'+i+'">'+(i+1)+'</option>')
    const roles=[...new Set(rows.map(r=>r[0]))].map(role=>'<option value="'+escapeHTML(role)+'">'+label("Play "+dialogueSpeakerName(role),"扮演 "+dialogueSpeakerName(role))+'</option>').join("")
    modal("Speaking practice",'<div class="speaking-panel"><label>'+label("Practice mode","练习方式")+' <select name="role"><option value="">'+label("Shadow both speakers","跟读整段对话")+'</option>'+roles+'</select></label>'+
      '<div class="practice-settings"><label>'+label("From line","起始句")+' <select name="from">'+options.join("")+'</select></label><label>'+label("Through line","结束句")+' <select name="to">'+options.map((o,i)=>i===rows.length-1?o.replace("<option","<option selected"):o).join("")+'</select></label>'+
      '<label>'+label("Pause","句间停顿")+' <select name="delay"><option value="500">'+label("0.5 s","0.5 秒")+'</option><option value="1500">'+label("1.5 s","1.5 秒")+'</option><option value="3000">'+label("3 s","3 秒")+'</option></select></label><label class="dialogue-repeat"><input type="checkbox" name="loop"> '+label("Repeat range","循环所选片段")+'</label></div>'+
      '<div role="status" class="practice-turn"></div><div class="practice-buttons">'+btn("dialogueStart",label("Start practice","开始练习"),"primary")+btn("dialogueStop",label("Stop","停止"),"secondary")+'</div>'+
      (navigator.mediaDevices?.getUserMedia&&window.MediaRecorder?'<details><summary>'+label("Record and compare","录下自己的声音，和示范对照")+icon("down",16)+'</summary><p>'+label("The recording stays on this device until you close this practice.","录音只留在本机，关闭练习后即清除。")+'</p>'+btn("dialogueRecord",label("Record my voice","录音"),"secondary")+' <span class="mic-status" role="status"></span><div class="recording"></div></details>':"")+'</div>')
  }
  function halt(){
    clearTimeout(timer);stopSound()
    dialog().querySelector(".practice-turn").replaceChildren()
  }
  function advance(){
    if(!session)return
    if(session.index<session.last)session.index++
    else if(field("loop").checked)session.index=session.first
    else{halt();dialog().querySelector(".practice-turn").textContent=lessonTranslation("Practice complete.");return}
    turn()
  }
  function turn(){
    const {rows,index}=session,[role,text]=rows[index]
    const pane=dialog().querySelector(".practice-turn")
    const mine=field("role").value===role
    pane.innerHTML=dialogueSpeakerLabel(role)+' <small>'+label('Line '+(index+1),'第 '+(index+1)+' 句')+'</small><p>'+(mine?label("Your turn. Say your reply aloud.","轮到你了，请说出你的回答。"):escapeHTML(text))+'</p>'+
      (mine?'<div class="practice-buttons">'+btn("dialogueModel",label("Hear the model","听示范"),"secondary")+btn("dialogueNext",label("Continue","继续"),"primary")+'</div>':"")
    if(!mine){
      const button=dialog().querySelector('[data-action="dialogueStart"]')
      playKorean(text,button,()=>{const token=audioToken;timer=setTimeout(()=>{if(session&&dialog().open&&audioToken===token)advance()},Number(field("delay").value))})
    }
  }
  async function record(button){
    if(recorder?.state==="recording"){releaseMic();return}
    clearTimeout(timer);stopSound()
    const current=session,request=++micRequest
    button.disabled=true
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true})
      if(session!==current||request!==micRequest||!dialog().open){stream.getTracks().forEach(t=>t.stop());return}
      trackStream=stream
      const chunks=[],capture=recorder=new MediaRecorder(stream)
      capture.ondataavailable=e=>chunks.push(e.data)
      capture.onstop=()=>{
        stream.getTracks().forEach(t=>t.stop())
        if(session!==current)return
        if(recordURL)URL.revokeObjectURL(recordURL)
        recordURL=URL.createObjectURL(new Blob(chunks,{type:capture.mimeType}))
        const audio=document.createElement("audio");audio.controls=true;audio.src=recordURL
        dialog().querySelector(".recording").replaceChildren(audio)
        button.innerHTML=label("Record again","重新录音")
      }
      capture.start();button.innerHTML=label("Finish recording","结束录音")
    }catch{releaseMic();if(session===current)dialog().querySelector(".mic-status").innerHTML=label("Microphone unavailable.","麦克风暂不可用。")}
    finally{button.disabled=false}
  }
  document.addEventListener("close",e=>{if(e.target===dialog()&&!dialog().open)close()},true)
  window.addEventListener("pagehide",close)
  return {open,act(action,button){
    if(!session)return
    dialog().querySelector(".recording audio")?.pause()
    if(action==="dialogueRecord")return record(button)
    releaseMic()
    if(action==="dialogueStart"){halt();session.first=Number(field("from").value);session.last=Math.max(session.first,Number(field("to").value));field("to").value=session.last;session.index=session.first;turn()}
    if(action==="dialogueStop")halt()
    if(action==="dialogueNext"){stopSound();advance()}
    if(action==="dialogueModel"){const text=session.rows[session.index][1];dialog().querySelector(".practice-turn p").textContent=text;playKorean(text,button)}
  }}
})()
