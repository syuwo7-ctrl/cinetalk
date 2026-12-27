const $ = id => document.getElementById(id)
const icons = {
 rewind:'<path d="M3 4v6h6M3.4 10a9 9 0 1 1 .5 6"/>',
 forward:'<path d="M21 4v6h-6M20.6 10a9 9 0 1 0-.5 6"/>',
 link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 home:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>',
 book:'<path d="M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15"/>',
 fire:'<path d="M12 2c1 5-6 6-3 12 2-1 4-3 5-6 4 3 6 6 5 9-1 4-5 5-7 5-6 0-9-5-7-11 1-3 4-4 7-9Z"/>',
 settings:'<path d="M10 2h4l.8 2.6 2 .9 2.6-1 2 3.5-1.9 2v3.7l1.9 2-2 3.5-2.6-1-2 .9L14 22h-4l-.8-2.9-2-.9-2.6 1-2-3.5 1.9-2V10L2.6 8l2-3.5 2.6 1 2-.9Z"/><circle cx="12" cy="12" r="3.5"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 4.6q0-2.5 2.2-1.2l12 7.3q2 1.3 0 2.6l-12 7.3Q6 22 6 19.4Z"/>',
 audio:'<path d="M3 14v-2a9 9 0 0118 0v2"/><rect x="3" y="12" width="4.5" height="8" rx="2"/><rect x="16.5" y="12" width="4.5" height="8" rx="2"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0014 0m-7 7v4m-3 0h6"/>',
 say:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 010 8m3-11a10 10 0 010 14"/>',
 chat:'<path d="M20 16a4 4 0 01-4 3H9l-6 3V7a4 4 0 014-4h10a4 4 0 014 4v7zM8 9h8m-8 4h5"/>',
 next:'<path d="m9 6 6 6-6 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 save:'<path d="M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4z"/>',
 tick:'<path d="m4 12 5 5L20 6"/>',
 practice:'<path d="M4 5v14m4-10v6m4-12v18m4-14v10m4-12v14"/>',
 folder:'<path d="M3 6a2 2 0 012-2h5l2 3h7a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2ZM3 10h18"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 chart:'<path d="M5 20v-6m7 6V4m7 16V9"/>',
 film:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6 4v16M18 4v16M2 9h4m-4 6h4m12-6h4m-4 6h4"/>'
}
const icon=(name,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const title=escapeText(course.title)
const subtitle=escapeText(course.subtitle)
const storageKey=course.storageKey
const caption=title+(subtitle?' · '+subtitle:'')
document.title=course.title+' '+course.subtitle+' · 免费英语听说练习 | 映语 CineTalk by Shuyu'
if(course.cover)document.documentElement.style.setProperty('--poster','url("'+course.cover+'")')
const btn=(action,label,cl='',symbol='')=>`<button data-do="${action}" class="${cl}">${symbol?icon(symbol):''}${label}</button>`
const button=(act,label,cl='',symbol='')=>btn(act,label,'btn '+cl,symbol)
const pages={home:['今日学习','home'],plan:['学习计划','plan'],practice:['自由练习','practice'],book:['词汇本','book']}
const modes={
 reviewOnly:['自由复习','选择收藏或待复习的表达','book','blue'],
 listen:['听力热身','听原句，试着辨认重点表达','audio','lilac',5],
 flash:['词汇闪卡','回忆词义，点读例句中的单词','book','blue',5],
 shadow:['台词跟读','逐句模仿语调，录下自己的声音','mic','orange',10],
 speak:['开口表达','看中文提示，用英语说出自己的句子','chat','green',10],
 gap:['句子填空','根据台词选出空缺的表达','plan','red'],
 recall:['中译英','根据中文释义回忆英文表达','practice','lilac']
}
const stages=[
 ['听懂情节','关掉字幕，从头听到尾。遇到熟悉的对白就开口跟读，前 20 天每天加练 5 个表达。'],
 ['听清连读','每天无字幕听完整部电影，留意漏听的弱读与连读，再模仿一次。'],
 ['同步跟读','跟着整部电影的对白开口，模仿人物的重音、停顿和语气。'],
 ['脱稿复述','无字幕听完整部电影后，挑一段对话，试着复述人物的意思。'],
 ['生活应用','无字幕听完并跟读后，选一个场景，把台词改成你生活中的表达。']
]
const defaultState={filmLog:{},resume:{},day:1,done:{},known:[],weak:[],saved:[],dates:[],rate:1,accent:course.accent,offset:0,position:{}}
let state=defaultState
try{state={...defaultState,...JSON.parse(localStorage.getItem(storageKey)||'{}')}}catch{}
let page='home',session=null,query='',filter='all',level='all',movieURL='',recordURL='',recorder,stream,audioClip,toastTimer,recordTimer,request=0
function notify(msg){
 $('toast').textContent=msg;$('toast').hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3500)
}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{notify('当前浏览器无法保存学习进度')}
}
const pad=n=>String(n).padStart(2,'0')
const dateKey=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
function at(n){let d=new Date();d.setDate(d.getDate()+n);return d}
const stamp=()=>dateKey(at(0))
const batch=day=>day>=1&&day<=20?Array.from({length:5},(_,i)=>(day-1)*5+i):[]
const stage=day=>Math.floor((day-1)/20)
const completed=d=>state.done[d]||[]
const total=()=>Object.keys(state.filmLog).length
const full=d=>Boolean(state.filmLog[d])
const todayFilm=()=>Number(Object.keys(state.filmLog).find(day=>state.filmLog[day]===stamp()))
const wordDays=()=>Array.from({length:20},(_,i)=>i+1)
const learned=d=>completed(d).includes('flash')
const lessonDay=()=>todayFilm()||Array.from({length:100},(_,i)=>i+1).find(day=>!full(day))||100
state.day=lessonDay()
let wordDay=null
function vocabularyDay(){
 return wordDay||Math.min(state.day,20)
}
function wordSection(){
 const count=wordDays().filter(learned).length
 const selected=vocabularyDay()
 const early=state.day<=20
 return `<div class="between wordhead"><strong>20 天词汇计划</strong><small>已学 ${count*5} / 100 个</small></div>
 <div class="progress"><i style="width:${count*5}%"></i></div>
 ${early?task('flash','vocab:'+selected,learned(selected),5):task('reviewOnly','practice')}
 <div class="between vocabfoot"><small>${early?'每天 5 个表达，完成后可自由复习':'新词安排已结束，按需复习'}</small>${btn('groups','全部 20 组','link')}</div>`
}
function groups(){
 popup('20 天词汇计划',`<p class="info">每组 5 个表达，已完成的组会标紫。可以随时补学或重练。</p><div class="daygrid groups">${wordDays().map(d=>btn('vocab:'+d,pad(d),learned(d)?'finished':'')).join('')}</div>`)
}
function streak(){
 const dates=Object.values(state.filmLog)
 let j=dates.includes(stamp())?0:1,n=0
 while(dates.includes(dateKey(at(-j)))){j++;n++}
 return n
}
function header(){
 $('nav').innerHTML=Object.entries(pages).map(([name,[label,symbol]])=>btn(name,label,name===page?'active':'',symbol)).join('')
 $('streak').innerHTML=icon('fire',21)+'连续 '+streak()+' 天'
 $('prefs').innerHTML=icon('settings',22)
}
function week(){
 const day=(at(0).getDay()+6)%7
 return '<div class="week"><div class="between"><strong>本周打卡</strong>'+btn('history','查看记录','link')+'</div><div class="days">'+Array.from('一二三四五六日',(v,i)=>{
 let d=at(i-day), ok=Object.values(state.filmLog).includes(dateKey(d))
 return `<div>${v}<span class="dot ${ok?'finished':i===day?'today':''}">${ok?icon('tick',16):d.getDate()}</span></div>`
 }).join('')+'</div></div>'
}
function task(mode,action,done=false,minutes=0){
 let [title,sub,symbol,color]=modes[mode]
 return `<button class="task" data-do="${action}"><span class="tile ${color}">${icon(symbol)}</span><span class="copy"><strong>${title}</strong><small>${sub}</small></span><span class="time ${done?'done':''}">${done?'已完成':minutes?minutes+' 分钟':''}</span><span class="chev">${icon(done?'tick':'next',18)}</span></button>`
}
function home(){
 let d=state.day, pct=total(), date=at(0)
 return `<div class="between pagehead"><h1>今日学习</h1><div class="date row">${icon('plan',17)}${date.getMonth()+1}月${date.getDate()}日　星期${'日一二三四五六'[date.getDay()]}</div></div>
 <section class="hero"><div><div class="row eyebrow"><span class="day">DAY ${pad(d)} / 100</span> 无字幕听说训练</div>
 <h2 class="${course.title.length>18?'long':''}">${title}</h2><div class="sub">${subtitle}${course.meta?'<span>'+escapeText(course.meta)+'</span>':''}</div>
 <div class="actions">${button('film',full(d)?'再次听电影':state.resume[d]?'继续听电影':'开始听电影','','play')}${button('resources','学习资料','glass','folder')}</div></div></section>
 <div class="homeExtras"><span class="freeText">本片练习免费 · 无需登录</span>${btn('shareLink','复制链接','link','link')}</div>
 <div class="layout"><section class="box"><div class="between"><h2>今日任务</h2><span class="task-count">${full(d)?'已打卡':'第 '+d+' 天'}</span></div>
 <button class="task" data-do="film"><span class="tile lilac">${icon('audio')}</span><span class="copy"><strong>无字幕听全片 · 跟读对白</strong><small>每天听同一部电影，可分段完成</small></span><span class="time ${full(d)?'done':''}">${full(d)?'已完成':'1 遍'}</span>${icon('next',17)}</button>
 <div class="between filmfoot">${btn('guide','训练方法','link','book')}${full(d)?btn('history','查看记录','link','tick'):button('confirmFilm','听完打卡','light','tick')}</div>
 ${wordSection()}</section>
 <section class="box"><div class="between"><h2>学习进度</h2>${btn('plan','100 天计划','link')}</div>
 <div class="stats"><div class="pct"><svg viewBox="0 0 126 126"><circle cx="63" cy="63" r="56" fill="none" stroke="#eeedfa" stroke-width="11"/><circle cx="63" cy="63" r="56" fill="none" stroke="#7162ed" stroke-width="11" pathLength="100" stroke-dasharray="${pct} 100" stroke-linecap="round"/></svg><b>${pct}%</b><small>听说进度</small></div>
 <div class="nums"><div><b>${pct}</b> <small style="display:inline">/ 100 天</small><small>已完成整片听说</small></div><div><b>${state.known.length}</b> <small style="display:inline">/ 100 个</small><small>已掌握词汇</small></div></div></div>${week()}</section></div>
 <section class="box"><div class="between"><h2>${d<=20?'今日表达':'待复习表达'}</h2>${btn('book','全部词汇','link')}</div>${d<=20?items(batch(d)):state.weak.length?items(state.weak.slice(0,5)):'<p class="empty">当前没有待复习的表达</p>'}</section>`
}
function plan(){
 return '<div class="between pagehead"><h1>100 天电影听说计划</h1>'+btn('guide','学习指南','link')+'</div><p class="muted">每天无字幕听《'+title+'》一遍，跟读对白。点击天数查看当天训练。</p><div class="between wordhead">'+btn('groups','20 天词汇计划','link','book')+btn('today','回到今天','link')+'</div>'+stages.map(([title,desc],s)=>`<section class="box phase"><div class="between"><h2>${title}</h2><small>第 ${20*s+1}–${20*s+20} 天</small></div><p>${desc}</p><div class="daygrid">${Array.from({length:20},(_,i)=>{let d=20*s+i+1;return btn('day:'+d,pad(d),(full(d)?'finished ':'')+(state.day===d?'current':''))}).join('')}</div></section>`).join('')
}
function practice(){
 return `<div class="between pagehead"><h1>自由练习</h1>${btn('resources','学习资料','link','folder')}</div><div class="box">
 <div class="between"><h2>选择练习范围</h2><select id="scope">${state.day<=20?'<option value="today">今日 5 个</option>':''}<option value="all">全部 100 个</option><option value="weak">待复习 (${state.weak.length})</option><option value="saved">收藏 (${state.saved.length})</option></select></div>
 ${Object.keys(modes).filter(m=>m!=='reviewOnly').map(m=>task(m,'free:'+m)).join('')}</div>`
}
const bookmark=i=>`<button class="bookmark ${state.saved.includes(i)?'saved':''}" aria-label="收藏 ${escapeText(words[i][0])}" aria-pressed="${state.saved.includes(i)}" data-do="save:${i}">${icon('save')}</button>`
function items(ids){
 return ids.map(i=>`<div class="item row"><button data-do="detail:${i}"><strong>${escapeText(words[i][0])}</strong><span>${escapeText(words[i][2])}</span><small>${words[i][5]}</small></button>${btn('word:'+i,'','bookmark','say')}${bookmark(i)}</div>`).join('')||'<p class="empty">这里还没有词条</p>'
}
function filtered(){
 return words.map((_,i)=>i).filter(i=>(filter==='all'||state[filter].includes(i))&&(level==='all'||words[i][5]===level)&&[0,2,3,4].some(k=>words[i][k].toLowerCase().includes(query.trim().toLowerCase())))
}
function book(){
 return `<div class="between pagehead"><h1>词汇本</h1>${btn('resources','下载资料','link','folder')}</div>
 <div class="box"><div class="row bar"><input id="search" placeholder="搜索英文、中文或例句" value="${escapeText(query)}">
 <select id="filter">${Object.entries({all:'全部词汇',saved:'我的收藏',weak:'待复习',known:'已掌握'}).map(([k,v])=>`<option value="${k}" ${filter===k?'selected':''}>${v}</option>`).join('')}</select>
 <select id="level">${['all','B2','C1'].map(k=>`<option value="${k}" ${level===k?'selected':''}>${k==='all'?'全部难度':k}</option>`).join('')}</select>${button('review','开始复习')}</div><div id="results">${items(filtered())}</div></div>`
}
function silence(){
 window.speechSynthesis?.cancel()
 if(audioClip){audioClip.pause();audioClip=null}
}
function speak(value){
 silence()
 if(!window.speechSynthesis){notify('当前浏览器不支持朗读，请使用 Safari 或 Chrome');return}
 const u=new SpeechSynthesisUtterance(value)
 u.lang=state.accent;u.rate=state.rate
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))notify('无法朗读，请检查设备的英文语音设置')}
 window.speechSynthesis.speak(u)
}
function endRecording(discard=true){
 if(discard)request++
 clearTimeout(recordTimer)
 if(recorder?.state==='recording')recorder.stop()
 stream?.getTracks().forEach(track=>track.stop())
 stream=null;recorder=null
 if(discard&&recordURL){URL.revokeObjectURL(recordURL);recordURL=''}
}
async function record(){
 if(recorder){endRecording(false);return}
 silence();endRecording()
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){notify('请在支持录音的浏览器中打开网站并允许麦克风访问');return}
 const ticket=++request
 try{
 const mic=await navigator.mediaDevices.getUserMedia({audio:true})
 if(ticket!==request){mic.getTracks().forEach(t=>t.stop());return}
 stream=mic
 const r=new MediaRecorder(mic),parts=[]
 recorder=r
 r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
 r.onstop=()=>{
 if(ticket!==request||!$('myAudio'))return
 recordURL=URL.createObjectURL(new Blob(parts,{type:r.mimeType}))
 $('myAudio').innerHTML='<audio class="rec" controls src="'+recordURL+'"></audio>'
 $('recordBtn').innerHTML=icon('mic')+'重新录音'
 }
 r.start();$('recordBtn').textContent='停止录音';$('myAudio').textContent='录音中，最长 60 秒'
 recordTimer=setTimeout(()=>endRecording(false),60000)
 }catch{endRecording();notify('录音需要麦克风权限，你也可以直接跟读')}
}
function stop(){silence();endRecording()}
let mediaTag='video'
function releasePlayer(){
 const player=$('feature')||$('video')
 if(!player)return
 player.onloadedmetadata=player.ontimeupdate=player.onseeked=player.onended=player.onerror=player.onplay=null
 player.pause()
 player.removeAttribute('src')
 player.load()
}
function localPlayer(id){
 return `<${mediaTag} id="${id}" controls playsinline preload="metadata" class="media" aria-keyshortcuts="ArrowLeft ArrowRight Space" src="${movieURL}"></${mediaTag}>
 <div class="seekBar" role="group" aria-label="播放跳转">
  ${button('skip:-5','后退 5 秒','light','rewind')}
  ${button('skip:5','快进 5 秒','light','forward')}
 </div>
 <div class="playerKeys">
  <span><kbd>←</kbd>后退 5 秒</span>
  <span><kbd>→</kbd>快进 5 秒</span>
  <span><kbd>空格</kbd>播放 / 暂停</span>
 </div>`
}
function skipSeconds(delta){
 const player=$('feature')||$('video')
 if(!player)return
 if(player.error||!player.readyState||Number.isNaN(player.duration)){
  notify(player.error?'文件无法播放，请更换文件':'文件正在载入，请稍后再试')
  return
 }
 // A manual seek leaves the timed excerpt. Only the exercise player has a clip limit.
 if(player.id==='video')player.ontimeupdate=null
 player.currentTime=Math.max(0,Math.min(player.duration,player.currentTime+delta))
}
function playerShortcut(e){
 const space=e.code==='Space'||e.key===' '
 if(!space&&e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
 if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||$('modal').open)return
 const player=$('feature')||$('video')
 const target=e.target
 if(!player||target.isContentEditable||target.closest('input,textarea,select,[role="textbox"],audio.rec'))return
 // Leave Space available to activate unrelated controls, e.g. check-in and recording.
 if(space&&target.closest('button,a')&&!target.closest('.seekBar,[data-do="scene"]'))return
 e.preventDefault()
 // Intercept before the browser's native timeline can also seek by percentage.
 e.stopPropagation()
 if(!space){
  skipSeconds(e.key==='ArrowLeft'?-5:5)
  return
 }
 if(e.repeat)return
 if(!player.paused){player.pause();return}
 player.play().catch(err=>{
  if(err.name!=='AbortError'&&player.isConnected)notify('无法播放，请检查文件或更换格式')
 })
}
document.addEventListener('keydown',playerShortcut,true)
function playScene(i){
 silence()
 if(!movieURL){speak(words[i][3]);return}
 const video=$('video')
 if(!video){speak(words[i][3]);return}
 audioClip=video
 const start=Math.max(0,words[i][9]+state.offset-.12)
 function startClip(){
 if(start>=video.duration){notify('片源长度不足，请重新选择影片');return}
 video.ontimeupdate=()=>{
  if(video.currentTime>=words[i][10]+state.offset+.15){
   video.ontimeupdate=null
   video.pause()
  }
 }
 video.currentTime=start;video.playbackRate=state.rate
 video.play().catch(()=>notify('播放失败，请检查文件编码或使用浏览器朗读'))
 }
 if(video.readyState)startClip()
 else video.onloadedmetadata=startClip
}
function tokens(str){
 return str.split(/([a-z]+(?:['’-][a-z]+)*)/gi).map((s,j)=>j%2?btn('say:'+s,escapeText(s),'token'):escapeText(s)).join('')
}
function sentence(i,k){
 let text=words[i][k],term=words[i][6],index=text.toLowerCase().indexOf(term.toLowerCase())
 let line=k===3&&index>=0?tokens(text.slice(0,index))+'<span class="target">'+tokens(text.slice(index,index+term.length))+'</span>'+tokens(text.slice(index+term.length)):tokens(text)
 const chinese=escapeText(sentenceZh[words[i][0]][k-3])
 const label=k===3?'剧中原句':'日常例句'
 return `<div class="detail bilingual">
 <div class="between"><strong>${label}</strong>${btn('sentence:'+i+':'+k,k===3?words[i][7]:'朗读例句','link','say')}</div>
 <p class="english" lang="en">${line}</p>
 <button class="meaning" type="button" data-do="meaning" aria-pressed="false" aria-label="切换${label}的中文译文" aria-describedby="zh-${i}-${k}">
 <span class="meaningHint"><span class="hanzi">译</span><span class="hoverHint">悬停看中文</span><span class="touchHint">点按看中文</span></span>
 <span class="meaningText" lang="zh-CN" id="zh-${i}-${k}">${chinese}</span></button>
 </div>`
}
function explanation(i){
 return `<h3>${escapeText(words[i][2])}</h3><p class="muted">${escapeText(words[i][1])}　${words[i][5]}</p>${sentence(i,3)}${sentence(i,4)}`
}
const shuffle=ids=>{
 const list=[...ids]
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list
}
function begin(mode,ids,daily){
 if(!ids.length){notify('当前范围还没有词条');return}
 let cursor=daily?state.position[vocabularyDay()+mode]||0:0
 session={mode,ids:[...ids],daily,cursor,shown:false,ok:0,newTask:!completed(vocabularyDay()).includes(mode)}
 render()
}
function training(){
 const {ids,mode,cursor,shown,daily}=session
 const i=ids[cursor], w=words[i], hasAudio=['listen','shadow'].includes(mode)
 const modeTitle=modes[mode][0]
 let front='',tips='',options=''
 if(mode==='flash'){front=escapeText(w[0]);tips='回忆这个表达的中文含义'}
 if(mode==='listen'){front=button('scene',movieURL?'播放电影原声':'听英文原句','','audio');tips='听完后，试着说出你听到的关键词和句意'}
 if(mode==='shadow'){front=escapeText(w[3]);tips=stage(state.day)===3&&daily?'听完后收起文字，尝试脱稿复述':'先听一句，再模仿语气和停顿'}
 if(mode==='speak'||mode==='recall'){front=escapeText(w[2]);tips=mode==='speak'?'用这个意思，说一句生活中会用到的英文':'想一想对应的英文单词或短语'}
 if(mode==='gap'){
 let line=w[3],a=line.toLowerCase().indexOf(w[6].toLowerCase())
 front=escapeText(line.slice(0,a))+' ______ '+escapeText(line.slice(a+w[6].length))
 tips='选择原句中缺少的表达'
 if(!shown){
 const candidates=shuffle(words.map((_,n)=>n).filter(n=>words[n][6].toLowerCase()!==w[6].toLowerCase()))
 const similar=n=>words[n][6].includes(' ')===w[6].includes(' ')
 const distractors=candidates.sort((a,b)=>Number(similar(b))-Number(similar(a))).slice(0,3)
 options='<div class="options">'+shuffle([i,...distractors]).map(n=>button('guess:'+n,escapeText(words[n][6]),'white')).join('')+'</div>'
 }}
 let mark=mode==='gap'&&shown?`<p class="${session.correct?'done':'pill'}">${session.correct?'回答正确':'再练一次 · '+escapeText(w[6])}</p>`:''
 return `<div class="practice"><div class="between pagehead">${btn('exit','退出练习','link')}<h2>${modeTitle}</h2><span class="muted">${cursor+1} / ${ids.length}</span></div>
 <div class="progress"><i style="width:${(cursor+1)/ids.length*100}%"></i></div>
 <div class="box study"><div class="between"><small>${daily?'词汇第 '+vocabularyDay()+' 组 · ':''}${title}</small>${bookmark(i)}</div>
 ${hasAudio&&movieURL?localPlayer('video'):''}
 <div class="question" ${!shown&&['flash','recall'].includes(mode)?'data-do="reveal" style="cursor:pointer"':''}>
 <div class="muted">${tips}</div>
 ${mode==='listen'?front:['shadow','gap'].includes(mode)?'<p id="front" class="quizline">'+front+'</p>':'<h2>'+front+'</h2>'}
 ${options}
 <div class="actions">${mode==='flash'?btn('word:'+i,'听发音','link','say'):''}
 ${mode==='shadow'?button('scene',movieURL?'播放原声':'朗读台词','light','say')+btn('hideText','隐藏原句','link'):''}
 ${hasAudio?btn('settings',movieURL?'原声设置':'载入影片','link','film'):''}</div>
 ${['shadow','speak'].includes(mode)?'<button class="btn white" id="recordBtn" data-do="record">'+icon('mic')+'录音对比</button><div id="myAudio"></div>':''}
 ${shown||mode==='gap'?'':button('reveal',mode==='flash'?'显示中文':'查看答案')}</div>
 ${shown?`${mark}${mode==='flash'?'':'<div class="phrase">'+btn('word:'+i,escapeText(w[0]),'','say')+'</div>'}${explanation(i)}<div class="actions">${mode==='gap'?button(session.correct?'yes':'no',cursor+1===ids.length?'完成练习':'下一题'):button('no','待复习','white')+button('yes',mode==='listen'?'听懂了':mode==='shadow'?'跟上了':mode==='speak'?'说出来了':'已掌握','','tick')}</div>`:''}</div>
 <div class="foot">${hasAudio?(movieURL?'本地影片原声 · 仅在本次打开期间有效':'浏览器合成朗读 · 可在设置中载入本地影片'):'点击例句中的单词即可听发音'}</div></div>`
}
function reveal(restore=true){
 if(session.shown)return
 const oldVideo=$('video'),oldAudio=$('myAudio'),oldRecord=$('recordBtn')
 session.shown=true
 $('app').innerHTML=training()
 if(oldVideo)$('video').replaceWith(oldVideo)
 if(oldAudio){$('myAudio').replaceWith(oldAudio);$('recordBtn').replaceWith(oldRecord)}
 if(session.mode==='flash')speak(words[session.ids[session.cursor]][0])
 if(restore)document.querySelector('.study h3')?.scrollIntoView({block:'nearest'})
}
function mark(ok){
 stop()
 const {ids,cursor,daily,mode}=session
 let id=ids[cursor]
 if(ok)session.ok++
 if(!ok||!daily||['flash','recall','speak','gap'].includes(mode)){
 state.known=state.known.filter(n=>n!==id)
 state.weak=state.weak.filter(n=>n!==id)
 state[ok?'known':'weak'].push(id)
 }
 session.cursor++;session.shown=false
 if(daily)state.position[vocabularyDay()+mode]=session.cursor%ids.length
 if(session.cursor===ids.length){
 const d=vocabularyDay()
 if(daily&&!learned(d))state.done[d]=[...completed(d),mode]
 persist();header()
 $('app').innerHTML=`<div class="box study practice"><h1>${daily?'第 '+d+' 组词汇练习完成':modes[mode][0]+'完成'}</h1><p class="info">本次通过 ${session.ok} / ${ids.length}　·　待复习 ${ids.length-session.ok} 个</p><br><div class="actions">${button('exit','返回','white')}${daily?button('groups','查看词汇计划'):button('repeat','再练一次')}</div></div>`
 window.scrollTo(0,0);return
 }
 persist();render()
}
function popup(title,content){
 silence()
 $('pane').innerHTML='<div class="between"><h2 id="dialogTitle">'+title+'</h2><button data-do="close" aria-label="关闭">'+icon('close')+'</button></div>'+content
 if(!$('modal').open)$('modal').showModal()
 $('modal').scrollTop=0
}
function settings(){
 popup('学习设置',`<label class="field">英语口音<select id="accent"><option value="en-GB">英式英语</option><option value="en-US">美式英语</option></select></label>
 <label class="field">播放速度<select id="rate">${[.65,.8,.9,1,1.15,1.25].map(n=>'<option value="'+n+'">'+n+' 倍速</option>').join('')}</select></label>
 <div class="detail"><h3>电影原声</h3><p class="muted" style="font-size:14px">选择本机上的《${title}》视频或音频，即可按字幕时间播放片段。文件只在当前页面读取，刷新后需重新选择。</p>
 <div class="field">${button('movie',movieURL?'更换影片':'选择本地影片','light','film')}${movieURL?btn('removeMovie','恢复合成朗读','link'):''}</div>
 <label class="field">时间偏移（秒）<input id="offset" type="number" step=".1" value="${state.offset}" style="width:110px"></label><small>原声开始过早时增加偏移量，过晚时减少。</small></div>
 <p class="muted">进度、收藏和设置保存在当前浏览器。录音仅供本题回听。</p><br>${button('close','完成','wide')}`)
 $('accent').value=state.accent;$('rate').value=state.rate
}
function history(){
 popup('学习记录',`<div class="between"><h3>连续听说 ${streak()} 天</h3><small>累计听说 ${total()} 天</small></div>
 <p class="info">每天听完全片并跟读后手动打卡，同一日期计一次。</p>
 <div class="detail">${state.dates.length?[...state.dates].reverse().map(d=>'<div class="between field">'+d+'<span class="done">'+(Object.values(state.filmLog).includes(d)?'整片听说':'过往练习')+'</span></div>').join(''):'<p class="empty">完成第一天训练，点亮第一条记录。</p>'}</div>${button('home','今日学习','wide')}`)
}
function film(){
 const d=state.day, resume=!movieURL||state.resume[d]?.file===movieKey?state.resume[d]:null
 return `<div class="practice"><div class="between pagehead">${btn('home','返回首页','link')}<h2>第 ${d} 天 · 无字幕听说</h2>${btn('guide','指南','link')}</div>
 <div class="box study"><h1>${title}</h1><p class="info">${stages[stage(d)][1]}</p>
 ${movieURL?localPlayer('feature'):`<div class="filmcover">${button('movie','选择本地电影或音频','','film')}</div>`}
 <p class="muted">${movieURL?'文件仅在本机播放，可暂停后继续。':'也可以在自己的播放器中关闭字幕，听完整部电影后回来打卡。'}</p>
 ${resume?'<p class="info">上次听到 '+new Date(resume.seconds*1000).toISOString().slice(11,19)+'，载入相同文件可续播。</p>':''}
 <br><div class="actions">${movieURL?button('movie','更换文件','white'):''}${full(d)?button('history','已完成 · 查看记录','light','tick'):button('confirmFilm','听完打卡','','tick')}</div></div></div>`
}
function setupFilm(){
 const clip=$('video')
 if(clip){
  clip.onplay=()=>{window.speechSynthesis?.cancel();audioClip=clip}
  clip.onerror=()=>notify('影片无法解码，请换用 MP4 或浏览器朗读')
 }
 const v=$('feature')
 if(!v)return
 const day=state.day,last=state.resume[day],file=movieKey
 v.onloadedmetadata=()=>{
  for(const track of v.textTracks)track.mode='disabled'
  if(last?.file===file&&last.seconds<v.duration)v.currentTime=last.seconds
  v.playbackRate=state.rate
 }
 function saveTime(){
  if(!v.isConnected||v.ended)return
  const seconds=Math.floor(v.currentTime)
  if(seconds>0)state.resume[day]={file,seconds}
  else delete state.resume[day]
  persist()
 }
 v.onseeked=saveTime
 v.ontimeupdate=()=>{
  if(!v.seeking&&Math.abs((state.resume[day]?.seconds||0)-v.currentTime)>4)saveTime()
 }
 v.onended=()=>{delete state.resume[day];persist();if(!full(day))handle('confirmFilm')}
 v.onerror=()=>notify('这个文件无法播放，请尝试 MP4 或使用自己的播放器')
}
let movieKey=''
function render(){
 releasePlayer()
 if(!session&&page==='home')state.day=lessonDay()
 header()
 $('app').innerHTML=session?training():({home,book,plan,practice,film})[page]()
 setupFilm()
 window.scrollTo(0,0)
}
function go(name){
 stop();$('modal').close();wordDay=null;page=name;session=null;render()
}
function handle(action,el){
 const [cmd,arg,k]=action.split(':'), i=Number(arg)
 if(cmd in pages){go(cmd);return}
 switch(cmd){
 case 'history':history();break
 case 'guide':popup('训练方法','<h3>100 天无字幕听说</h3><p class="info">每天把同一部电影完整听一遍，尽量跟着演员说。可以分几次听完。用自己的播放器时请关闭字幕，听完后回到这里打卡。每天限一次，漏一天可从累计进度继续。</p><div class="detail"><h3>前 20 天辅助词汇</h3><p class="info">每天 5 个表达，共 100 个。随时可在词汇计划里补学。第 21 天起专注听说，按需查看待复习词汇。</p></div>'+button('home','回到首页','wide'));break
 case 'meaning':{
 const on=el.getAttribute('aria-pressed')!=='true'
 el.setAttribute('aria-pressed',String(on))
 if(on && el.getBoundingClientRect().bottom>Math.min(innerHeight,$('modal').open?$('modal').getBoundingClientRect().bottom:innerHeight)){
   el.scrollIntoView({block:'nearest'})
 }
 break}
 case 'about':about();break
 case 'shareLink':shareLink();break
 case 'resources':popup('学习资料',`<h3>${caption}</h3><p class="info">100 个表达　·　B2 至 C1　·　免费自学</p>
 <a class="task row" href="${course.excel}" download="映语-About-Time-100.xlsx"><span class="tile green">${icon('book')}</span><span class="copy"><strong>Excel 完整词表</strong><small>剧中原句、日常例句、字幕时间</small></span><span class="link">下载</span></a>
 <a class="task row" href="${course.eudic}" download="映语-About-Time-欧路词单.txt"><span class="tile blue">${icon('folder')}</span><span class="copy"><strong>欧路词典词单</strong><small>TXT · 每行一个英文词条</small></span><span class="link">下载</span></a>
 <div class="field">${btn('settings','载入本地影片','link','film')}${btn('guide','学习指南','link')}</div>${btn('about','© 2026 Shuyu · 关于映语与使用说明','miniCopy')}`);break
 case 'close':$('modal').close();break
 case 'settings':settings();break
 case 'movie':$('movie').click();break
 case 'removeMovie':stop();releasePlayer();URL.revokeObjectURL(movieURL);movieURL='';$('modal').close();render();break
 case 'today':go('home');break
 case 'day':{
 const date=state.filmLog[i]
 popup('第 '+i+' 天 · '+stages[stage(i)][0],`<p>${stages[stage(i)][1]}</p><p class="info">${date?date+' 已完成整片听说':i===lessonDay()?'今日训练':'计划预览'}</p><br><div class="actions">${button('film','今日听说','','audio')}${i<=20?button('vocab:'+i,'第 '+i+' 组词汇','light'):''}</div>`)
 break}
 case 'groups':groups();break
 case 'vocab':$('modal').close();stop();wordDay=i;begin('flash',batch(i),true);break
 case 'film':state.day=lessonDay();go('film');break
 case 'confirmFilm':
 $('feature')?.pause()
 if(todayFilm()||total()===100){history();break}
 popup('确认今日打卡',`<p>今天已经无字幕听完《${title}》一遍，并跟读了对白吗？</p><br><div class="actions">${button('close','继续练习','white')}${button('finishFilm','已听完，打卡','','tick')}</div>`)
 break
 case 'finishFilm':{
 if(todayFilm()||total()===100){history();break}
 const d=lessonDay()
 state.filmLog[d]=stamp()
 if(!state.dates.includes(stamp()))state.dates.push(stamp())
 delete state.resume[d]
 persist();go('home');notify(d===100?'已完成 100 天听说训练！':'第 '+d+' 天听说已完成，明天继续！');break}
 case 'free':{
 const scope=$('scope').value
 const ids=scope==='today'?batch(state.day):scope==='all'?words.map((_,n)=>n):state[scope]
 begin(arg,shuffle(ids),false);break}
 case 'review':begin('flash',filtered(),false);break
 case 'repeat':begin(session.mode,shuffle(session.ids),false);break
 case 'exit':go(page);break
 case 'record':record();break
 case 'hideText':$('front').hidden=!$('front').hidden;el.textContent=$('front').hidden?'显示原句':'隐藏原句';break
 case 'word':speak(words[i][0]);break
 case 'say':speak(arg);break
 case 'scene':playScene(session.ids[session.cursor]);break
 case 'skip':skipSeconds(i);break
 case 'sentence':Number(k)===3&&$('video')?playScene(i):speak(words[i][Number(k)]);break
 case 'detail':popup('词条详情','<div class="between"><div class="phrase">'+btn('word:'+i,escapeText(words[i][0]),'','say')+'</div>'+bookmark(i)+'</div>'+explanation(i));break
 case 'save':{
 if(state.saved.includes(i))state.saved=state.saved.filter(n=>n!==i)
 else state.saved.push(i)
 persist();document.querySelectorAll('[data-do="save:'+i+'"]').forEach(node=>node.outerHTML=bookmark(i));if($('results'))$('results').innerHTML=items(filtered());break}
 case 'guess':session.correct=i===session.ids[session.cursor];reveal();break
 case 'reveal':reveal();break
 case 'yes':case 'no':mark(cmd==='yes');break
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]')
 if(el)handle(el.dataset.do,el)
 else if(e.target.closest('.bilingual .english'))handle('meaning',e.target.closest('.bilingual').querySelector('.meaning'))
 if(e.target===$('modal'))$('modal').close()
})
$('modal').addEventListener('close',silence)
document.addEventListener('input',e=>{
 const {id,value}=e.target
 if(id==='search'){query=value;$('results').innerHTML=items(filtered())}
})
document.addEventListener('change',e=>{
 const {id,value}=e.target
 if(id==='movie'){
 const f=e.target.files[0];if(!f)return
 stop();releasePlayer();if(movieURL)URL.revokeObjectURL(movieURL)
 mediaTag=f.type.startsWith('audio/')||(!f.type&&/\.(mp3|m4a|wav|aac|flac|ogg|oga|opus|aiff?)$/i.test(f.name))?'audio':'video'
 movieKey=f.name+'-'+f.size;movieURL=URL.createObjectURL(f);e.target.value='';$('modal').close();render();notify('影片已载入');return
 }
 if(id==='filter')filter=value
 if(id==='level')level=value
 if(id==='level'||id==='filter')$('results').innerHTML=items(filtered())
 if(['rate','accent','offset'].includes(id)){
 state[id]=id==='accent'?value:Number(value)||0;persist()
 }
})
render()


function refreshDay(){
 if(!session&&['home','plan','practice'].includes(page)&&!$('modal').open&&state.day!==lessonDay()){
  state.day=lessonDay()
  render()
 }
}
window.addEventListener('focus',refreshDay)
setInterval(refreshDay,30000)
