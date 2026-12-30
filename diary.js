const cards=Array.from(all('.diary-story'))
const small=matchMedia('(max-width: 899px)')
let page=0
function selectPage(n){
 page=(n+cards.length)%cards.length
 cards.forEach((card,i)=>card.hidden=small.matches&&i!==page)
 $('#count').textContent='0'+(page+1)+' / 03'
}
small.addEventListener('change',()=>selectPage(page))
selectPage(0)
all('.turn button').forEach((b,i)=>b.onclick=()=>selectPage(page+(i?1:-1)))
cards.forEach(card=>card.onclick=e=>{
 e.preventDefault()
 show(Number(card.dataset.case))
 const target=tabs[index]
 target.focus({preventScroll:true})
 const anchor=small.matches?$('.tabs'):$('#story')
 anchor.scrollIntoView({block:'start'})
})
const strip=$('.moments')
let start
strip.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
strip.addEventListener('touchcancel',()=>start=null)
strip.addEventListener('touchend',e=>{
 if(!start||!small.matches)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 start=null
 if(Math.hypot(dx,dy)<10&&e.cancelable&&e.target.closest(".diary-story")===cards[page]){
  e.preventDefault()
  cards[page].click()
  return
 }
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){
  if(e.cancelable)e.preventDefault()
  selectPage(page+(dx<0?1:-1))
 }
},{passive:false})
strip.addEventListener('keydown',e=>{
 if(small.matches&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  selectPage(page+(e.key==='ArrowRight'?1:-1))
  cards[page].focus({preventScroll:true})
 }
})
