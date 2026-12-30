;(()=>{
 const open=$('#companion'),box=$('#concierge'),words=$('#words'),input=$('#wordsIn'),links=$('#destination'),chips=$('#hints')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const topics={
  line:['回 LINE','我會先擬一段回覆。像客人問「自然捲能不能剪這款？」我會先請她拍一張平常吹乾後的照片。你改好、按下送出，她才會收到。','看看回覆草稿',1],
  ig:['寫 IG 貼文','「轉過頭，髮尾剛好掃過臉頰。」我會從作品裡的一個細節起筆。來看看這句話怎麼變成一篇貼文。','看作品貼文',0],
  quote:['客人問價','客人問「染髮多少錢？」我會先釐清髮長，照設計師的價目表提供價格。像示範裡小苗選短髮，就看到 2,180 元。需要看髮況才能判斷的部分，會交給設計師。','看問價到約好','visit'],
  book:['排預約','小苗想約週二上午十一點染髮。她先看到暫留，等赫希按下確認，才會收到預約通知。','看雙視角示範','visit'],
  mirror:['鏡前之約','挑一位虛擬經紀人，聊聊你想成為什麼樣的設計師。完整六幕會用 LINE 登入。想先試試自己的語氣，可以先選一句話。','先試一題','voice'],
  cost:['費用','正式方案還沒定案。登記試用不會收費，也不代表已開通。你可以先看看目前的測試範圍。','看試用說明','faq'],
  join:['想試用','選一件最想交給我的工作，就能開啟寫給 Nance 的信件草稿。記得在信箱按下寄出，才會送出申請。','選擇試用需求','join'],
  privacy:['資料安全','這個問答只在你的瀏覽器裡比對關鍵字，重新整理就會清空。別貼客人的姓名、電話或對話。','了解試用方式','faq'],
  about:['認識 Isa','我是 Isa，平常在畫面角落等你。你可以問我怎麼整理預約、寫作品貼文，或回覆還在猶豫的客人。','看赫希的一天','diary']
 }
 const sections={
  top:['嗨，我是 Isa。忙著做頭髮時，最怕漏掉客人的哪一則訊息？','quote line book join'],
  diary:['我陪赫希從遞髮夾忙到核對明天的預約。你想看哪一段？','ig line book mirror'],
  visit:['小苗想約週二染髮。你可以點「接單」，看看赫希在哪裡確認。','book line ig join'],
  day:['收工後，哪件事還會讓你一直看手機？','line book ig join'],
  story:['剛才的案例裡，哪一步你想再看仔細一點？','line ig book join'],
  mirror:['你想讓客人怎麼記住你？我們可以先試一句貼文，再走進鏡前之約。','mirror ig about'],
  faq:['試用前，你最想確認哪件事？','cost privacy join line'],
  join:['先挑一件最想省時間的事，我帶你打開試用信。','join cost privacy']
 }
 let current='top',last='',scheduled=false,reply=''
 const sectionsList=[...all('main>section')]
 function position(){
  scheduled=false
  const y=innerHeight*.48,at=sectionsList.find(s=>{const r=s.getBoundingClientRect();return r.top<y&&r.bottom>=y})?.id||'join'
  if(current!==at){current=at;open.classList.remove('hello');void open.offsetWidth;open.classList.add('hello')}
  const h=innerHeight,w=innerWidth,size=open.offsetHeight
  const controls=[...all('main a,main button,main summary,main label,.diary-story span,footer a,.baseline,.snippet')].filter(b=>!b.closest('dialog')&&!b.matches('.diary-story')).map(b=>b.getBoundingClientRect()).filter(r=>r.width&&r.right>w-open.offsetWidth-26&&r.bottom>0&&r.top<h)
  let base=22
  for(const r of controls.sort((a,b)=>b.bottom-a.bottom)){
   if(h-base-size<r.bottom+8&&h-base>r.top-8)base=h-r.top+10
  }
  open.style.setProperty('--raise',Math.round(Math.min(base,h-size-8))+'px')
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(position)}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule)
 new ResizeObserver(schedule).observe(document.body)
 new MutationObserver(schedule).observe($('#top'),{subtree:true,attributes:true,attributeFilter:['hidden','class']})
 document.addEventListener('toggle',schedule,true)
 position()
 function animate(){
  box.classList.remove('bloom')
  void box.offsetWidth
  if(!reduced.matches)box.classList.add('bloom')
 }
 function draw(key='',question=''){
  reply=key
  const [intro,list]=sections[current]
  $('#yourWords').textContent=question
  words.textContent=key==='unknown'?'我還沒學會回答這個問題。可以換個說法，或從下面挑一個主題。':topics[key]?.[1]||intro
  links.replaceChildren()
  function link(label,target){
   const b=document.createElement('button');b.textContent=label+'　↗';b.onclick=()=>route(target);links.append(b)
  }
  if(topics[key])link(...topics[key].slice(2))
  if(key==='mirror'){
   const a=document.createElement('a');a.href='https://mirror.heysence.com/';a.textContent='完整六幕　↗';links.append(a)
  }
  chips.replaceChildren()
  const keys=key==='unknown'?'line ig book mirror cost join':list
  for(const k of keys.split(' ').filter(k=>k!==key)){
   const b=document.createElement('button');b.textContent=topics[k][0];b.onclick=()=>{draw(k,b.textContent);$('#answer').focus({preventScroll:true})};chips.append(b)
  }
  if(key){const b=document.createElement('button');b.textContent='重選';b.onclick=()=>{draw();$('#answer').focus()};chips.append(b)}
  $('.thought').scrollTop=0
  if(!reduced.matches)$('#answer').animate([{opacity:.1,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:310})
 }
 $('#answer').tabIndex=-1
 function route(to){
  box.close()
  if(to==='voice'){$('#start').click();return}
  let el
  if(typeof to==='number'){
   show(to);tabs[to].focus({preventScroll:true});el=$(small.matches?'.tabs':'#story')
  }else{
   el=$('#'+to);el.tabIndex=-1;el.focus({preventScroll:true})
  }
  el.scrollIntoView({block:'start'})
 }
 open.onclick=()=>{
  if(last!==current||!reply)draw()
  last=current;box.showModal();animate()
 }
 $('#shut').onclick=()=>box.close()
 $('#replayIsa').onclick=animate
 box.onclose=()=>{box.classList.remove('bloom');input.value='';schedule()}
 const lookup=[
 ['privacy',/個資|資料|隱私|安全|紀錄|記錄/],['mirror',/鏡|六幕|職涯|經紀人|語氣/],['quote',/問價|報價|染髮|剪髮|燙髮|髮長|價目/],['cost',/價格|費用|付費|多少錢|價錢|收費|免費|訂閱/],
 ['join',/開通|申請|試用|登記|體驗|加入/],['book',/預約|時間|排程|行程|時段|改約|排班/],
 ['ig',/ig|作品|社群|發文|貼文|文案|照片/],['line',/line|訊息|回覆|回客|回話|問價|發送|傳送/],['about',/你好|嗨|hey|你是誰|isa|會做|能做|幫忙|功能|介紹/]]
 $('#askIsa').onsubmit=e=>{
  e.preventDefault();const q=input.value.trim();if(!q)return
  const k=lookup.find(([,r])=>r.test(q.normalize('NFKC').toLowerCase()))?.[0]||'unknown'
  input.value='';input.blur();draw(k,q);$('#answer').focus({preventScroll:true})
 }
})()
