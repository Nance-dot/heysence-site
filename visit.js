;(()=>{
 const section=$('#visit'), screen=$('.v-screen'), play=$('.v-play')
 const steps=[...all('.v-steps button')], shots=all('.v-screen img')
 const scenes=[
  ['客人','短髮染髮 2,180 元。小苗選了週二上午十一點。',50,92],
  ['客人','畫面寫明「先留位」。小苗知道還要等赫希確認。',31,39],
  ['設計師','不用翻對話。赫希核對時段，按下「確認」。',12,46],
  ['設計師','工作台提醒赫希，預約通知已送出。',50,12],
  ['客人','小苗打開「我的預約」，看到「約好囉！」',28,14]
 ]
 let n=0, visible=false, running=!matchMedia('(prefers-reduced-motion: reduce)').matches, timer
 function schedule(){
  clearTimeout(timer)
  play.textContent=running?'暫停':n===4?'重播':'播放'
  if(running&&visible&&!document.hidden)timer=setTimeout(()=>show(n+1),4000)
 }
 function show(i){
  n=i
  const [role,line,x,y]=scenes[n]
  steps.forEach((b,j)=>{
   b.setAttribute('aria-pressed',j===n)
   shots[j].hidden=j!==n
  })
  screen.setAttribute('aria-label',shots[n].alt+(n===4?'。點擊重看':'。點擊看下一幕'))
  screen.style.setProperty('--x',x+'%')
  screen.style.setProperty('--y',y+'%')
  $('.v-scene strong').textContent='0'+(n+1)+'　/　'+role+'視角'
  $('.v-scene p').textContent=line
  if(n===4)running=false
  section.classList.remove('v-cut')
  void section.offsetWidth
  section.classList.add('v-cut')
  schedule()
 }
 steps.forEach((b,i)=>b.onclick=()=>{running=false;show(i)})
 screen.onclick=()=>{running=false;show((n+1)%5)}
 play.onclick=()=>{running=!running;if(n===4)show(0);else schedule()}
 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.55
  if(visible)section.classList.add("screen-in")
  schedule()
 },{threshold:[0,.55]}).observe(screen)
 show(0)
})()
