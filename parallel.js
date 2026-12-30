;(()=>{
 const reel=$('#parallel'),shots=[...all('.rushes>*')],choice=all('.switch22 button'),hours=all('.hours22 button')
 const run=$('#run22'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 const script=[
 ['一睜眼，先回 LINE。','昨晚說要改時間的那位，訊息跑去哪了？','LINE　／　小苗','「今天能改成下午嗎？」'],
 ['先喝口咖啡。','Isa 把改約放在今天的第一件事。赫希看過，才定下時間。','ISA　／　今日待確認','小苗想改到下午　·　待你確認'],
 ['剪到一半，手機又亮了。','手上還在修瀏海，那頭的客人已經等了好一會兒。','LINE　／　小安','「我有自然捲，也能剪這款嗎？」'],
 ['這一刀，慢慢剪。','Isa 先擬好回覆。等赫希放下剪刀，看過再送出。','ISA　／　回覆草稿','「方便拍一張平常吹乾後的樣子嗎？」'],
 ['照片挑好了。然後呢？','今天最喜歡的作品，又卡在第一句。','IG　／　新增貼文','撰寫說明⋯'],
 ['這句，很像我。','赫希從 Isa 的草稿裡挑了一句，再補上自己的整理小技巧。','ISA　／　貼文草稿示範','「轉過頭，髮尾剛好掃過臉頰。」'],
 ['都關燈了，還在翻對話。','明天十一點，小安到底約好了沒？','LINE　／　小安','「那我明天十一點過去喔？」'],
 ['今晚，是真的下班了。','赫希下午就確認了預約。明天見，小安。','ISA　／　預約已確認','明天 11:00　·　小安　·　設計剪髮']
 ]
 let i=0,elapsed=0,last=0,raf,visible=false,playing=!motion.matches
 const length=5200
 function draw(){
  const end=i===8
  reel.classList.toggle('with22',i%2===1)
  reel.classList.toggle('end22',end)
  $('.fade22').hidden=!end
  $('.reelbody').hidden=end
  shots.forEach((el,k)=>el.classList.toggle('current22',k===i))
  choice.forEach((b,k)=>b.setAttribute('aria-pressed',!end&&i%2===k))
  if(!end){
   const [line,sub,who,note]=script[i]
   $('.reeltype time').textContent=hours[i>>1].textContent
   $('.reeltype h2').textContent=line
   $('.reeltype p').textContent=sub
   $('.receipt small').textContent=who
   $('.receipt strong').textContent=note
  }
  hours.forEach((b,k)=>b.setAttribute('aria-pressed',k===(i>>1)))
  reel.classList.remove('cut22')
  void reel.offsetWidth
  reel.classList.add('cut22')
  progress()
 }
 function progress(){
  hours.forEach((b,k)=>b.style.setProperty('--pct',Math.min(100,Math.max(0,(i-2*k+elapsed/length)*50))+'%'))
 }
 function tick(now){
  if(last)elapsed+=Math.min(now-last,250)
  last=now
  if(elapsed>=length){go(i+1, true);return}
  progress()
  raf=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(raf);last=0
  const active=visible&&!document.hidden&&!$('dialog[open]')
  const rolling=active&&playing&&i<8
  run.textContent=i===8?'▶':playing?'Ⅱ':'▶'
  run.setAttribute('aria-label',i===8?'重播微電影':playing?'暫停微電影':'播放微電影')
  reel.classList.toggle('freeze22',!rolling)
  shots.forEach((el,k)=>{
   if(el.tagName!=='VIDEO')return
   if(k===i&&active){
    if(el.preload==='none')el.preload='auto'
    el.muted=true
    if(rolling&&!motion.matches)el.play().catch(()=>{})
    else el.pause()
   }else el.pause()
  })
  if(rolling)raf=requestAnimationFrame(tick)
 }
 function go(next,auto=false){
  i=next;elapsed=0;playing=auto&&i<8
  if(shots[i]?.tagName==='VIDEO')shots[i].currentTime=0
  draw();sync()
 }
 choice.forEach((b,k)=>b.onclick=()=>go(i===8?k:2*(i>>1)+k))
 hours.forEach((b,k)=>b.onclick=()=>go(2*k+i%2))
 run.onclick=()=>{if(i===8)go(0,true);else{playing=!playing;sync()}}
 $('#again22').onclick=()=>go(0,true)
 reel.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();go(Math.max(0,Math.min(8,i+(e.key==='ArrowLeft'?-1:1))))
  }
 })
 all('a[href="#parallel"]').forEach(a=>a.addEventListener('click',()=>go(0,!motion.matches)))
 motion.addEventListener('change',()=>{playing=false;sync()})
 document.addEventListener('visibilitychange',sync)
 document.addEventListener('toggle',sync,true)
 new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.5;sync()},{threshold:[0,.5]}).observe(reel)
 draw();sync()
})()
