// Resolve the palette before the stylesheet loads, even when opening index.html directly.
const appearance=(()=>{
  const device=window.matchMedia("(prefers-color-scheme: dark)")
  const options={system:"System",light:"Light",dark:"Dark"}
  let preference="system"
  try{
    const saved=JSON.parse(localStorage.getItem("haru:theme"))
    if(saved==="dark"||saved==="light")preference=saved
  }catch{} // File URLs and private tabs may block storage.

  function apply(){
    const dark=preference==="system"?device.matches:preference==="dark"
    document.documentElement.dataset.theme=dark?"dark":"light"
    document.querySelector('meta[name="theme-color"]').content=dark?"#101d1c":"#fbfbf8"
  }
  function render(){
    const trigger=$("#theme")
    trigger.innerHTML=icon(document.documentElement.dataset.theme==="dark"?"light":"dark",21)
    trigger.title="Appearance · "+options[preference]
    $("#themePanel").innerHTML='<strong>Appearance</strong>'+Object.entries(options).map(([key,name])=>
      btn("theme",icon(key,18)+name+(preference===key?icon("check",17):""),"",key,"aria-pressed="+(key===preference))
    ).join("")
    translateView($("#themePanel"))
    trigger.title=lessonTranslation(trigger.title)
  }
  function panel(open){
    $("#themePanel").hidden=!open
    $("#theme").setAttribute("aria-expanded",open)
  }
  function choose(key){
    preference=key
    apply()
    render()
    panel(false)
    $("#theme").focus({preventScroll:true})
    persist("theme",key)
  }
  apply()
  document.addEventListener("DOMContentLoaded",()=>{
    render()
    device.addEventListener("change",()=>{
      if(preference==="system"){apply();render()}
    })
  })
  return {panel,choose,render}
})()
