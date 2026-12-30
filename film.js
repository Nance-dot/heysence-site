(()=>{
 const root=$('#top'),scenes=Array.from(all('#film article')),tracks=Array.from(all('.tracks button'))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const play=$('#play'),intro=$('.intro')
 let position=0,elapsed=0,last=0,offscreen=false,paused=reduced.matches,raf
 const duration=6000
 const video=$('#liveShot'),shot=video.closest('article')
 let running=false
 function media(reset=false){
  if(reset){
   video.pause()
   shot.classList.remove('ready')
   if(video.readyState)video.currentTime=0
  }
  if(position!==2||!running){video.pause();return}
  if(!video.error&&!video.ended)video.play().catch(()=>{})
 }
 video.onplaying=()=>{if(position===2&&running)shot.classList.add('ready')}
 video.onerror=()=>shot.classList.remove('ready')
 function paint(){
  tracks.forEach((t,i)=>{
   t.style.setProperty('--progress',i<position?1:i===position?elapsed/(position===0?9000:duration):0)
   if(t.getAttribute('aria-current')!==String(i===position))t.setAttribute('aria-current',String(i===position))
  })
 }
 function jump(i){
  if(!paused)root.classList.remove('manual')
  if(i===0)window.dispatchEvent(new Event("reprint"))
  position=i;elapsed=0;last=0
  scenes.forEach((scene,k)=>scene.hidden=i!==k+1)
  media(true)
  intro.inert=i!==0
  root.classList.toggle('playing',i!==0)
  $('.baseline output').textContent='0'+(i+1)+' / 04'
  paint()
 }
 function tick(now){
  if(last)elapsed+=Math.min(100,now-last)
  last=now
  if(elapsed>=(position===0?9000:duration))jump((position+1)%4)
  paint()
  raf=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(raf);last=0
  const stop=paused||offscreen||document.hidden||!!$('dialog[open]')
  running=!stop
  media()
  root.classList.toggle('still',stop)
  play.textContent=paused?'▶':'Ⅱ'
  play.setAttribute('aria-label',paused?'開始播放':'暫停播放')
  if(!stop)raf=requestAnimationFrame(tick)
 }
 play.onclick=()=>{paused=!paused;sync()}
 tracks.forEach((t,i)=>t.onclick=()=>{paused=i!==2||reduced.matches;root.classList.add('manual');jump(i);sync()})
 $('#again').onclick=()=>{paused=false;jump(0);sync()}
 all('[data-open]').forEach(btn=>btn.onclick=()=>{
  paused=true;sync()
  show(+btn.dataset.open)
  tabs[index].focus({preventScroll:true})
  $(small.matches?'.tabs':'#story').scrollIntoView()
 })
 root.addEventListener('focusin',e=>{
  if(e.target.matches('.caption button,.intro a')&&e.target.matches(':focus-visible')){paused=true;sync()}
 })
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',()=>{paused=reduced.matches;sync()})
 all('dialog').forEach(d=>new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['open']}))
 new IntersectionObserver(([e])=>{offscreen=e.intersectionRatio<.32;sync()},{threshold:[0,.32]}).observe(root)
 jump(0);sync()
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}
 }),{threshold:.12})
 all('.diary-story,.photo,.proof,#mirror img,#faq details,#join h2').forEach(el=>observer.observe(el))
})()
