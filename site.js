const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q)
const tabs=all('.tabs button'),panels=all('.panel')
const notes=[$('#detail').innerHTML,'客人看到貼文，傳來第一則訊息。<br>Isa 先擬好回覆，等你確認。','你和客人敲定時間後，<br>預約和她在意的細節，都留在同一處。']
let index=0
function show(n){
 index=n
 window.dispatchEvent(new CustomEvent('example',{detail:n}))
 tabs.forEach((b,i)=>{b.setAttribute('aria-pressed',n===i);if(panels[i])panels[i].hidden=n!==i})
 $('#detail').innerHTML=notes[n]
 $('#next').innerHTML=['看客人怎麼問','看預約結果','重看這個案例'][n]+' <span>'+(n===2?'↺':'→')+'</span>'
 $('.bar span:last-child').textContent='0'+(n+1)+' — 03'
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
$('#next').onclick=()=>show((index+1)%3)
function reset(){$('#copied').textContent='';$('#excerpt').hidden=true;$('#lines').hidden=false}
$('#start').onclick=()=>{reset();$('#voice').showModal()}
all('#lines button').forEach((b,i)=>b.onclick=()=>{
 $('#lines').hidden=true;$('#excerpt').hidden=false
 $('#excerpt p').textContent=['早上多睡十分鐘，撥一撥就出門。這次把短髮剪在下巴，順著原本的彎度吹乾就好。你早上最想省掉哪個整理步驟？','長度落在下巴，讓髮尾順著臉型走。保留耳側的重量，轉頭時，側臉的線條也跟著柔和下來。'][i]
 $('#excerpt button').focus()
})
$('#excerpt button').onclick=()=>{reset();$('#lines button').focus()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}))
 all('.hours div,.spread h2,#mirror h2').forEach(el=>observer.observe(el))
 const img=$('.heroPic img')
 addEventListener('scroll',()=>{if(scrollY<innerHeight)img.style.transform='translateY('+scrollY*.12+'px)'},{passive:true})
}

const drawer=$('#drawer')
$('#menu').onclick=()=>drawer.showModal()
drawer.querySelectorAll('a').forEach(link=>link.onclick=()=>drawer.close())
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect()
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}))
async function copyContent(node,status,done){
 try{
  await navigator.clipboard.writeText(node.textContent.trim())
  status.textContent=done
 }catch{
  const range=document.createRange()
  range.selectNodeContents(node)
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  status.textContent='已選取，請手動複製'
 }
}
$('#copy').onclick=()=>copyContent($('.contact').firstChild,$('#feedback'),'已複製信箱')
$('#copyText').onclick=()=>copyContent($('#excerpt p'),$('#copied'),'已複製貼文')
function draft(){
 const task=$('input[name=task]:checked').value
 const body='Hi Nance，\r\n\r\n我想搶先試用 SÉNCE，最想請 Isa 幫我'+task+'。開放試用時請通知我，謝謝！'
 $('#mail').href='mailto:hello@heysence.com?subject='+encodeURIComponent('我想搶先試用 SÉNCE')+'&body='+encodeURIComponent(body)
}
all('input[name=task]').forEach(input=>input.onchange=draft)
window.addEventListener('pageshow',draft)
draft()
