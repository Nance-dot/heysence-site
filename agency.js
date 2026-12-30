;(()=>{
 const section=$('#agency'),roll=$('#roll'),buttons=all('.cuts button'),host=$('#editions')
 const scenes=[
 ['先找到你想被記住的那一點。','赫希最擅長剪出早上好整理的短髮。從「鏡前之約」聊起，把這個特色留在她的自介、作品和回覆裡。','01　 /　 SIGNATURE','Her signature'],
 ['同一款短髮，今天可以怎麼發？','早上發限動，問「出門前，你有幾分鐘吹頭髮？」晚上用一支短片示範吹法，貼文再放剪前與剪後的差別。','02　 /　 DAILY EDIT','The daily edit'],
 ['哪一篇，真的帶來了客人？','想像兩篇作品，一篇按讚多，另一篇讓人私訊問價、指定赫希。把觸及、詢問和預約放在一起看，再決定下一支拍什麼、廣告投哪篇。','03　 /　 REACH','Beyond likes'],
 ['下次見面，從上次那句話接著聊。','「上次說早上只有五分鐘，這次吹起來順手嗎？」想把客人說過的話、剪過的款式和回訪時間留在一起，讓每次關心都更像你。','04　 /　 RETURN','See you again']
 ]
 let n=0,timer,visible=false,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches
 function schedule(){
  clearTimeout(timer)
  roll.textContent=playing?'Ⅱ　暫停':n===3?'↻　重播':'▶　播放'
  if(playing&&visible&&!document.hidden&&!$('dialog[open]'))timer=setTimeout(()=>flip(n+1),7600)
 }
 function render(index){
  n=index
  buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',i===n)})
  const [title,body,num,line]=scenes[n]
  $('.brief strong').textContent=title
  $('.brief p').textContent=body
  section.classList.remove('expose')
  void section.offsetWidth
  section.classList.add('expose')
  if(n===3)playing=false
  schedule()
 }
 function flip(i){
  const deck=host.querySelector('.click-stack')
  if(!deck||i===n){schedule();return}
  const distance=(i-n+4)%4
  for(let k=0;k<(distance===3?1:distance);k++)
   deck.dispatchEvent(new MouseEvent('click',{bubbles:true,shiftKey:distance===3}))
 }
 window.mountEditions(host,scenes,render)
 function manual(){playing=false;schedule()}
 host.addEventListener('pointerdown',manual)
 host.addEventListener('keydown',e=>{if(e.key!=='Tab')manual()})
 buttons.forEach((b,i)=>b.onclick=()=>{playing=false;flip(i)})
 roll.onclick=()=>{playing=!playing;if(n===3)flip(0);else schedule()}
 new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.65;schedule()},{threshold:.65}).observe($('.brief'))
 document.addEventListener('visibilitychange',schedule)
 document.addEventListener('toggle',schedule,true)
 render(0)
})()
