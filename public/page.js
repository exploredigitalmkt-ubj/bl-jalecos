const menu = document.querySelector('#menu')
const toggle = document.querySelector('.toggle')
const links = [...menu.querySelectorAll('a')]
const dialog = document.querySelector('dialog')
const channels = dialog.querySelectorAll('a')
document.querySelector('#year').textContent = new Date().getFullYear()

function setMenu(open) {
  menu.classList.toggle('open',open)
  toggle.setAttribute('aria-expanded',String(open))
  if(open) links[0].focus({preventScroll:true})
}
toggle.addEventListener('click',()=>setMenu(!menu.classList.contains('open')))
document.addEventListener('click',event=>{
  if(!toggle.contains(event.target) && menu.classList.contains('open')) setMenu(false)
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.classList.contains('open')){
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('focusin',event=>{
  if(menu.classList.contains('open') && !menu.contains(event.target) && event.target!==toggle) setMenu(false)
})
matchMedia('(min-width:1024px)').addEventListener('change',()=>setMenu(false))
const sections = links.map(a=>document.querySelector(a.hash))
function updateCurrent(){
  const point = innerHeight*.38
  let current = null
  sections.forEach((section,i)=>{
    const {top,bottom} = section.getBoundingClientRect()
    if(top<=point && bottom>point && (i || point<document.querySelector('.hero').getBoundingClientRect().bottom)) {
      if(i===1 || i===2) {
        if(location.hash===links[i].hash || innerWidth<768) current=i
      } else current=i
    }
  })
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)current=links.length-1
  links.forEach((a,i)=>{
    if(i===current) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
for(const event of ['scroll','hashchange','resize','load']) window.addEventListener(event,updateCurrent,{passive:true})
updateCurrent()

document.querySelectorAll('[data-alternative]').forEach(link=>link.addEventListener('click',event=>{
  if(!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  channels[0].href=link.href
  channels[1].href=link.dataset.alternative
  dialog.showModal()
}))
dialog.addEventListener('click',event=>{
  if(event.target.closest('a')) dialog.close()
  if(event.target===dialog){
    const rect=dialog.getBoundingClientRect()
    if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom)dialog.close()
  }
})
