// Localize presentation only. Action values, audio text, answers and save keys use the original data.
const lessonLocales = {en: {name: "English"}}
let explanationLanguage = loadLocal("explanation-language", "en")

function lessonTitleParts(item) {
  return lessonLocales[explanationLanguage]?.titles?.[item.id] ?? [item.title,item.accent].filter(Boolean)
}
function lessonDisplayTitle(item) {
  return lessonTitleParts(item).join(explanationLanguage==="zh-Hans" && lessonLocales[explanationLanguage]?.titles?.[item.id] ? "" : " ")
}

function lessonTranslation(source) {
  if(typeof source!=="string" || explanationLanguage==="en")return source
  const locale=lessonLocales[explanationLanguage]
  if(!locale)return source
  const lookup=key=>locale.shared?.[key] ?? locale.lessons?.[lesson?.id]?.[key] ?? locale.catalog?.[key]
  const text=source.trim()
  const direct=lookup(text)
  if(typeof direct==="string")return source.replace(text,()=>direct)
  if(/[一-鿿]/.test(source)&&!/[가-힣]/.test(source))return source
  if(!/[A-Za-z]/.test(source))return source
  return source.replace(/[A-Za-z][A-Za-z ’'&,!?-]*[A-Za-z!?]|[A-Za-z]+/g,part=>lookup(part)??part)
}

// Rendered labels may combine icons, counters and text. Only visit display text and accessibility attributes.
function translateView(root) {
  if(explanationLanguage==="en" || !root)return
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT)
  let node=root
  do{
    if(node.nodeType===Node.TEXT_NODE){
      if(node.parentElement?.closest('[lang="ko"], [translate="no"], #voice option[value]:not([value=""])'))continue
      const value=lessonTranslation(node.data)
      if(value!==node.data)node.data=value
    }else{
      for(const key of ["aria-label","placeholder","alt","title"]){
        if(node.hasAttribute(key))node.setAttribute(key,lessonTranslation(node.getAttribute(key)))
      }
    }
  }while(node=walker.nextNode())
}

function renderSiteLanguage(){
  if(!Object.hasOwn(lessonLocales,explanationLanguage))explanationLanguage="en"
  document.documentElement.lang=explanationLanguage
  const control=$("#lesson-language")
  control.replaceChildren(...Object.entries(lessonLocales).map(([code,locale])=>{
    const option=new Option(locale.name,code)
    option.lang=code
    return option
  }))
  control.value=explanationLanguage
  for(const el of document.querySelectorAll("[data-label]"))el.setAttribute("aria-label",lessonTranslation(el.dataset.label))
  for(const el of document.querySelectorAll("[data-caption]"))el.textContent=lessonTranslation(el.dataset.caption)
}
