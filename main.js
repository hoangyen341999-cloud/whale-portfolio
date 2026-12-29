'use strict'
const {works,local}=window.portfolio
const settings=window.siteSettings||{}
const icp=settings.icp||window.portfolio.icp
const police=settings.police||window.portfolio.police
const policeLink=settings.policeLink||window.portfolio.policeLink
const httpsLink=u=>{try{return !!u&&new URL(u).protocol==='https:'}catch{return false}}
if(!local)for(const w of works){
 const linked=settings.links?.[w.id]
 if(httpsLink(linked))w.options=[{url:new URL(linked).href,name:'在线体验'}]
}
const canTry=w=>w.options.length>0||w.album
const byId=id=>works.find(item=>item.id===id)
const $=(q,root=document)=>root.querySelector(q)
const $$=(q,root=document)=>[...root.querySelectorAll(q)]
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  heart:'<path d="M12 21C9.4 18.5 2 14.2 2 8.4c0-5.4 6.7-7.4 10-2.7 3.3-4.7 10-2.7 10 2.7 0 5.8-7.4 10.1-10 12.6Z"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
  up:'<path d="M12 21V4m-7 7 7-7 7 7"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.8M3 12h.8M3 19h.8"/>',
  compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-2.8 6.2-6.2 2.8 2.8-6.2Z"/>',
  chess:'<path d="M5 18h14l1.5 3h-17L5 18Zm2 0 1-8h8l1 8M5 3h3v3h2.5V3h3v3H16V3h3v5l-3 2H8L5 8Z"/>',
  game:'<path d="M8 5h8c3 0 4.4 2 5.2 6l.9 5c.7 4.4-2.5 5.2-4.4 2.7l-2.3-3H8.6l-2.3 3C4.4 21.2 1.2 20.4 2 16l.8-5C3.6 7 5 5 8 5Zm-2 5.5h4M8 8.5v4M15 11.6h.01M17.5 9.3h.01"/>',
  flag:'<path d="M5 21V4m0 1c5-6 9 4 15-1v11c-6 5-10-5-15 1"/>',
  book:'<path d="M12 6c-3-2.4-6-2.4-10-1.5V19c4-1 7-1 10 1.3C15 18 18 18 22 19V4.5c-4-.9-7-.9-10 1.5v14"/>',
  art:'<rect x="2.5" y="3.5" width="19" height="17" rx="3"/><circle cx="8.2" cy="9.2" r="1.6"/><path d="m3.5 18 5-4 3 2.5 5.6-6 4 4"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5M12 7.6v.15" stroke-width="2.2"/>',
  play:'<path fill="currentColor" stroke-width="2.5" d="M6.6 4.6c0-1 1.1-1.5 1.9-.9l11.2 7.2c.9.6.9 1.6 0 2.2L8.5 20.3c-.8.5-1.9 0-1.9-1Z"/>',
  stars:'<path fill="currentColor" stroke="none" d="M9 1C8 9 7 10 0 11.5 7 13 8 14 9 22c1.4-8 2-9 9-10.5C11 10 10.4 9 9 1ZM19 0c-.5 3.8-1.4 4.4-5 5 3.6.8 4.5 1.2 5 5 .8-3.8 1.2-4.2 5-5-3.8-.6-4.2-1.2-5-5Zm0 14c-.5 3.1-1 3.6-4 4 3 .5 3.5 1 4 4 .5-3 1-3.5 4-4-3-.4-3.5-.9-4-4Z"/>',
  zoom:'<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6M7 10h6m-3-3v6"/>',
  full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  exit:'<path d="M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6"/>',
  open:'<path d="M14 3h7v7M21 3 10 14m0-9H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>'
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('jinghai-portfolio-'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('jinghai-portfolio-'+k,JSON.stringify(v));return true}catch{return false}}
let saved=new Set(get('saved',[]).filter(id=>byId(id)))
let view=get('view','grid'), category='全部作品', featured=0, currentPage='home', query='',toastId
const groups={'全部作品':'grid',...(!local?{'在线体验':'play'}:{}),'探索冒险':'compass','策略模拟':'chess','休闲益智':'game','历史推演':'flag','互动学习':'book','美术图鉴':'art'}
const picks=works.filter(w=>w.feature).sort((a,b)=>a.feature-b.feature)
const panel=$('#panel'), player=$('#player'), viewer=$('#viewer')
function notify(message){
 const el=$('.toast')
 clearTimeout(toastId);el.hidden=false;el.textContent=message
 toastId=setTimeout(()=>el.hidden=true,1750)
}
function favorite(w,extra=''){
 return '<button data-like="'+w.id+'" class="like '+extra+'" aria-label="收藏'+w.title+'" aria-pressed="'+saved.has(w.id)+'">'+icon('heart')+'</button>'
}
function toggle(w){
 const add=!saved.has(w.id)
 if(add)saved.add(w.id);else saved.delete(w.id)
 const kept=save('saved',[...saved])
 if(currentPage==='saved')renderCards()
 $$('[data-like="'+w.id+'"]').forEach(b=>b.setAttribute('aria-pressed',String(add)))
 notify((add?'已收藏《':'已取消收藏《')+w.title+'》'+(kept?'':'，仅本次有效'))
}
function imageButton(action,i,name,cls='circle'){
 return '<button class="'+cls+'" data-action="'+action+'" title="'+name+'" aria-label="'+name+'">'+icon(i)+'</button>'
}
function mainAction(w,label='',idx=0,cls='primary'){
 const target=w.options[idx],text=label||(w.album?'打开图鉴':target?'立即体验':'浏览图集')
 const inner=icon(w.album||!target?'art':'play')+text
 if(target&&target.url.startsWith('https://'))return '<a class="btn '+cls+'" href="'+esc(target.url)+'" target="_blank" rel="noopener noreferrer">'+inner+'</a>'
 return '<button class="btn '+cls+'" data-start="'+w.id+'" data-index="'+idx+'">'+inner+'</button>'
}
function showFeature(n){
 featured=(n+picks.length)%picks.length
 const w=picks[featured]
 $('.scenery').innerHTML='<img fetchpriority="high" class="'+w.id+'" src="'+w.images[0].full+'" alt="">'
 $('#feature-copy').innerHTML='<div class="kicker">'+icon('stars')+'精选作品</div>'+
  '<h1 class="hero-title">'+w.title+(w.id==='sword'?'<span class="seal" aria-label="鲸海">鲸<br>海</span>':'')+'</h1>'+
  '<p class="lead">'+w.lead+'</p><div class="picks">'+mainAction(w)+'<button class="btn" data-work="'+w.id+'">'+icon('info')+'作品详情</button></div>'
 for(const b of $$('#dots button'))b.setAttribute('aria-pressed',String(+b.dataset.slide===featured))
}
$('#dots').innerHTML=picks.map((w,i)=>'<button data-slide="'+i+'" aria-label="查看'+w.title+'"></button>').join('')
if(picks.length===1)$('.slider').hidden=true
function art(w,lazy=true) {
 const multi=w.album && w.id!=='duel'
 return '<div class="art '+(multi?'multi':'')+'">'+w.images.slice(0,multi?3:1).map(im=>'<img alt="" '+(lazy?'loading="lazy"':'')+' src="'+im.thumb+'">').join('')+'</div>'
}
function renderCards(){
 const all=works.filter(w=>currentPage!=='saved'||saved.has(w.id))
 const visible=all.filter(w=>category==='全部作品'||w.group===category||(category==='在线体验'&&canTry(w)))
 $('.num').textContent=all.length+' 件'
 $$('.filter').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)))
 $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)))
 $('#work-count').textContent=category+'，共 '+visible.length+' 件作品'
 $('#cards').className=view
 const items=visible.map((w,i)=>'<article class="work">'+art(w,i>3)+
 (!local&&canTry(w)?'<span class="can-play">'+icon(w.album?'art':'play')+(w.album?'图鉴':'可体验')+'</span>':'')+'<div class="caption"><h2><button data-work="'+w.id+'" class="hit">'+w.title+'</button></h2>'+
 '<div class="tags">'+w.tags.join('<i></i>')+'</div><p class="intro">'+w.story+'</p></div>'+
 mainAction(w,'',0,'row-action')+favorite(w)+'</article>')
 $('#cards').innerHTML=items.join('')||'<div class="empty">'+icon('heart')+'<h2>'+(all.length?'这个分类还没有收藏':'还没有收藏作品')+'</h2><p>点击封面右上角的爱心，把喜欢的作品留在这里。</p><a href="#library" class="btn primary">浏览作品库</a></div>'
}
function navigate(page,reset=true){
 const home=page==='home'
 if(page!==currentPage||reset){
   currentPage=page;category='全部作品';$('.filters').scrollLeft=0
   $('.hero').hidden=!home
   $('.library-heading').hidden=home
   $('#library-title').textContent=page==='saved'?'我的收藏':'作品库'
   $$('nav a, #saved').forEach(a=>{
     const on=a.hash==='#'+page;a.classList.toggle('current',on)
     if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
   })
   renderCards()
   if(reset)window.scrollTo(0,0)
 }
}
function showDialog(d){
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function closeDialog(d){
 if(d===player){
   if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
   const frame=$('iframe',d)
   if(frame)frame.remove()
 }
 d.close()
 d.innerHTML=''
}
function menu(show){
 $('#mobile-menu').hidden=!show
 $('#more').setAttribute('aria-expanded',String(show))
}
function search(){
 panel.className='finder'
 panel.innerHTML='<h2 id="panel-title" class="sr">搜索作品</h2><div class="form">'+icon('search')+'<input type="search" aria-label="搜索作品" placeholder="搜索名称、类别或玩法" autofocus autocomplete="off" maxlength="80">'+imageButton('back','close','关闭搜索','bare')+'</div><div id="matches"></div>'
 const input=$('input',panel)
 input.value=query
 const results=()=>{
   query=input.value
   const term=query.toLowerCase().trim().split(/\s+/)
   const matches=works.filter(w=>term.every(s=>[w.title,w.group,w.tags.join(' '),w.story,w.images.map(i=>i.label).join(' '),w.options.map(o=>o.name).join(' '),w.id].join(' ').toLowerCase().includes(s)))
   $('#matches').innerHTML='<div class="search-count" role="status">'+(query.trim()?'找到 '+matches.length+' 件作品':'全部作品')+'</div>'+
    (matches.map(w=>'<button class="result" data-work="'+w.id+'">'+art(w)+'<span><b>'+w.title+'</b><small>'+w.group+'　'+w.tags[0]+'</small></span>'+icon('right')+'</button>').join('')||'<p class="no-result">换一个词试试，比如“鲸”或“策略”。</p>')
 }
 input.oninput=results
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#matches .result')?.click()}
 results();showDialog(panel);input.focus()
}
function about(){
 panel.className='about'
 panel.innerHTML=imageButton('back','close','关闭','close circle')+
  '<img src="whale.svg" width="64" alt=""><h2 id="panel-title">关于鲸海工坊</h2>'+
  '<p>这里是我的互动作品集。最初的鲸海里只有一条鲸、一艘红帆小船和六座岛。后来，岛上有了书院和剑客，云海尽头有了一座长城。</p>'+
  '<p>除了鲸海，我也在做历史推演、策略沙盘和学习游戏。你可以从喜欢的画面走进去，也可以在作品库里按题材挑选。</p>'+
  '<p class="muted">'+(local?'游戏按需打开，三维作品建议使用支持 WebGL 2 的浏览器。':'点「在线体验」进入生态沙盘和图鉴，也可翻阅各作品的画面与介绍。')+' 作品收藏只保存在当前浏览器。部分画面使用 AI 生成。</p>'+
  '<a class="btn primary" href="#library">浏览作品库</a>'
 showDialog(panel)
}
let detailWork,photo=0
function detailPic(n){
 photo=(n+detailWork.images.length)%detailWork.images.length
 const im=detailWork.images[photo]
 const stage=$('.detail-img')
 stage.src=im.thumb
 stage.alt=im.label||detailWork.title+'画面 '+(photo+1)
 $('.photo-count').textContent=(photo+1)+' / '+detailWork.images.length
 for(const b of $$('.thumbs button')){
    const selected=+b.dataset.picture===photo
    b.setAttribute('aria-pressed',String(selected))
    if(selected){
      const rail=b.parentElement
      rail.scrollLeft=b.offsetLeft-rail.offsetLeft-rail.clientWidth/2+b.offsetWidth/2
    }
 }
 const img=new Image()
 img.onload=()=>{if(stage.isConnected&&detailWork.images[photo]===im)stage.src=im.full}
 img.src=im.full
}
function details(w,start=0){
 detailWork=w
 panel.className='details'
 const files=w.options
 const playable=files.length>0
 const choice=files.length>1?'<div class="versions" aria-label="选择体验版本">'+files.map((o,i)=>'<button data-option="'+i+'" aria-pressed="'+(i===0)+'">'+o.name+'</button>').join('')+'</div>':''
 panel.innerHTML=imageButton('back','close','关闭详情','close circle')+
 '<div class="stage"><button data-action="expand" aria-label="放大查看"><img alt="" class="detail-img"><span class="photo-count"></span><span class="glass">'+icon('zoom')+'</span></button></div>'+
 '<div class="thumbs">'+w.images.map((im,i)=>'<button data-picture="'+i+'" aria-label="'+(im.label||'画面 '+(i+1))+'"><img alt="" loading="lazy" src="'+im.thumb+'"></button>').join('')+'</div>'+
 '<div class="details-copy"><div class="inline"><h2 id="panel-title">'+w.title+'</h2>'+favorite(w,'circle')+'</div>'+
 '<div class="tags">'+[w.group,...w.tags].join('<i></i>')+'</div><p>'+w.story+'</p>'+
 (playable?'<p class="hint">'+w.hint+'</p>':w.album?'<p class="hint">点击下方按钮打开图鉴，左右滑动或用方向键翻页。</p>':'')+
 choice+'<div class="bottom"><div class="start-button">'+mainAction(w)+'</div><span class="size"></span><span class="credit">'+(w.gl&&['forest','iron','sky'].includes(w.id)||['oil','exchange','shores'].includes(w.id)?'实机画面':'含 AI 生成画面')+'</span></div></div>'
 if(playable&&files[0].mb)setOption(0)
 showDialog(panel)
 detailPic(start)
}
function setOption(i){
 const w=detailWork
 $$('[data-option]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.option===i)))
 $('.start-button').innerHTML=mainAction(w,'',i)
 $('.size').textContent=(w.id==='portraits'?'':w.options[i].mb+' MB')+(w.gl&&!(w.id==='weigang'&&i)?'　WebGL 2':'')
}
function play(w,index){
 const opt=w.options[index]
 player.innerHTML='<div class="shell"><div class="playbar"><button class="leave" data-action="back">'+icon('left')+'返回</button><span class="playing">'+w.title+(w.options.length>1?'　'+opt.name:'')+'</span><a target="_blank" rel="noopener" href="'+opt.url+'" class="bare" title="在新窗口打开" aria-label="在新窗口打开">'+icon('open')+'</a>'+(document.fullscreenEnabled?imageButton('fullscreen','full','全屏','bare'):'')+'</div>'+
 '<div class="loading">正在打开《'+w.title+'》…</div>'
 showDialog(player)
 const frame=document.createElement('iframe')
 frame.title=w.title
 frame.allow='fullscreen; autoplay; gamepad'
 frame.allowFullscreen=true
 frame.onload=()=>{if(frame.isConnected){$('.loading',player).hidden=true;frame.classList.add('ready');frame.focus()}}
 frame.src=opt.url
 $('.shell',player).append(frame)
}
document.addEventListener('fullscreenchange',()=>{
 const btn=$('[data-action="fullscreen"]')
 if(btn){const on=!!document.fullscreenElement
   btn.title=on?'退出全屏':'全屏';btn.setAttribute('aria-label',btn.title);btn.innerHTML=icon(on?'exit':'full')
 }
})
let galleryWork,galleryIndex=0
function galleryPic(n){
 const w=galleryWork
 galleryIndex=(n+w.images.length)%w.images.length
 const im=w.images[galleryIndex],stage=$('.zoom-area')
 stage.classList.remove('magnified')
 const img=$('img',stage)
 img.src=im.full;img.alt=im.label||w.title+'画面 '+(galleryIndex+1)
 $('.gallery-label').textContent=(im.label||w.title)+'　'+(galleryIndex+1)+' / '+w.images.length
}
function gallery(w,i){
 galleryWork=w
 viewer.innerHTML=imageButton('back','close','关闭画廊','circle close')+
  '<div class="zoom-area"><button data-action="zoom" aria-label="切换画面大小"><img alt=""></button></div>'+imageButton('g-prev','left','上一张','circle g-prev')+imageButton('g-next','right','下一张','circle g-next')+'<div class="gallery-label"></div>'
 showDialog(viewer);galleryPic(i)
}
function route(name,extra={}){
 if(!player.open&&!panel.open&&!viewer.open)history.replaceState({...history.state,restore:true},'')
 history.pushState({page:currentPage,parent:true,...extra},'', '#'+name)
 sync()
}
function goBack(){
 if(history.state?.parent)history.back()
 else {history.replaceState(null,'','#'+currentPage);sync()}
}
function sync(){
 const [cmd,id,n]=location.hash.slice(1).split('/')
 const w=byId(id),idx=Number(n)||0
 const root=['saved','library','home'].includes(cmd)
 const parent=history.state?.page||'home'
 if(player.open)closeDialog(player)
 if(viewer.open)closeDialog(viewer)
 if(root||!cmd){
   if(panel.open)closeDialog(panel)
   navigate(cmd||'home',!history.state?.restore)
   return
 }
 navigate(parent,false)
 if(cmd==='play'&&w?.options[idx]?.url.startsWith('works/'))return play(w,idx)
 if(cmd==='gallery'&&w)return gallery(w,w.images[idx]?idx:0)
 if(cmd==='find')return search()
 if(cmd==='about')return about()
 if(cmd==='work'&&w){
   if(panel.open&&panel.className==='details'&&detailWork===w)return
   return details(w)
 }
 if(panel.open)closeDialog(panel)
 navigate('home')
}
window.addEventListener('popstate',sync)
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button')
 if(!el){menu(false);return}
 const data=el.dataset,a=data.action
 if(a!=='menu')menu(false)
 if(el.matches('a[href^="#"]')){
  e.preventDefault()
  const hash=el.getAttribute('href')
  if(hash!==location.hash)history.pushState({},'',hash)
  else history.replaceState({},'',hash)
  sync()
 }else if(data.like)toggle(byId(data.like))
 else if(data.slide!=null)showFeature(+data.slide)
 else if(data.work)route('work/'+data.work)
 else if(data.start){
   const w=byId(data.start)
   if(w.options.length)route('play/'+w.id+'/'+data.index)
   else route('gallery/'+w.id+'/'+(panel.open&&detailWork===w?photo:0))
 }
 else if(data.category){category=data.category;renderCards();el.scrollIntoView({inline:'nearest',block:'nearest'})}
 else if(data.view){view=data.view;save('view',view);renderCards()}
 else if(data.picture!=null)detailPic(+data.picture)
 else if(data.option!=null)setOption(+data.option)
 else if(a==='menu')menu($('#mobile-menu').hidden)
 else if(a==='prev'||a==='next')showFeature(featured+(a==='prev'?-1:1))
 else if(a==='back')goBack()
 else if(a==='find'||a==='about'){query='';route(a)}
 else if(a==='top')window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 else if(a==='expand')route('gallery/'+detailWork.id+'/'+photo)
 else if(a==='g-prev'||a==='g-next')galleryPic(galleryIndex+(a==='g-prev'?-1:1))
 else if(a==='zoom'){
   const stage=$('.zoom-area')
   const rect=el.getBoundingClientRect()
   const x=e.detail?(e.clientX-rect.left)/rect.width:.5,y=e.detail?(e.clientY-rect.top)/rect.height:.5
   if(stage.classList.toggle('magnified')){
     stage.scrollLeft=stage.scrollWidth*x-stage.clientWidth*.5;stage.scrollTop=stage.scrollHeight*y-stage.clientHeight*.5
   }
 }
 else if(a==='fullscreen'){
   if(document.fullscreenElement)document.exitFullscreen()
   else $('.shell',player).requestFullscreen().catch(()=>{el.title='请使用右侧新窗口打开'})
 }
})
for(const d of [viewer,panel,player]){
 d.addEventListener('cancel',e=>{e.preventDefault();goBack()})
 d.addEventListener('click',e=>{
  if(e.target===d&&d===panel){
    const b=d.getBoundingClientRect()
    if(e.clientX<b.x||e.clientX>b.right||e.clientY<b.y||e.clientY>b.bottom)goBack()
  }
 })
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&panel.open&&!viewer.open&&!player.open&&!e.isComposing){e.preventDefault();goBack();return}
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea')||player.open)return
 if(e.key==='Escape')menu(false)
 if(e.key==='/'&&!panel.open&&!viewer.open){e.preventDefault();query='';route('find')}
 const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(!delta)return
 if(viewer.open)galleryPic(galleryIndex+delta)
 else if(panel.open&&panel.className==='details')detailPic(photo+delta)
 else if(!panel.open&&currentPage==='home'&&scrollY<200)showFeature(featured+delta)
})
function swipe(target,change){
 let start
 target.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 target.addEventListener('touchend',e=>{
   if(!start||e.target.closest('.magnified,.thumbs'))return
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)change(dx>0?-1:1)
   start=null
 },{passive:true})
}
swipe($('.hero'),n=>showFeature(featured+n))
swipe(viewer,n=>galleryPic(galleryIndex+n))
swipe(panel,n=>{if(panel.className==='details')detailPic(photo+n)})
$('.filters').innerHTML=Object.entries(groups).filter(([g])=>g==='全部作品'||g==='在线体验'&&works.some(canTry)||works.some(w=>w.group===g)).map(([g,ic])=>'<button data-category="'+g+'" class="filter">'+icon(ic)+g+'</button>').join('')
$('#summary').textContent=works.length+' 件作品'
if(icp)$('.legal').innerHTML='<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">'+esc(icp)+'</a>'
if(police&&httpsLink(policeLink))$('.legal').insertAdjacentHTML('beforeend','<a href="'+esc(policeLink)+'" target="_blank" rel="noopener"><img src="assets/police.png" width="19" alt="">'+esc(police)+'</a>')
showFeature(0)
renderCards()
sync()
