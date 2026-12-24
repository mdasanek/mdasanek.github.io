const $=id=>document.getElementById(id)
const dateField=$('date'),timeField=$('time'),city=$('city'),list=$('list'),error=$('error')
const form=document.querySelector('form'),results=document.querySelector('section')
$('info').onclick=()=>document.querySelector('dialog').showModal()
$('close').onclick=()=>document.querySelector('dialog').close()
for(const [field,next,sep] of [[dateField,timeField,'.'],[timeField,city,':']]){
 field.oninput=()=>{
 error.textContent=''
 const n=field.value.replace(/\D/g,'').slice(0,field===dateField?8:4)
 field.value=[n.slice(0,2),n.slice(2,4),n.slice(4)].filter(Boolean).join(sep)
 }
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();next.focus()}}
}
const local=[
 ['Москва','Россия',55.756,37.617,'Europe/Moscow','Moscow'],
 ['Санкт-Петербург','Россия',59.94,30.31,'Europe/Moscow','Saint Petersburg'],
 ['Великий Новгород','Россия',58.52,31.275,'Europe/Moscow','Veliky Novgorod'],
 ['Ереван','Армения',40.18,44.51,'Asia/Yerevan','Yerevan'],
 ['Белград','Сербия',44.805,20.466,'Europe/Belgrade','Belgrade'],
 ['Сомбор','Сербия',45.77,19.11,'Europe/Belgrade','Sombor'],
 ['Тбилиси','Грузия',41.69,44.83,'Asia/Tbilisi','Tbilisi'],
 ['Минск','Беларусь',53.9,27.56,'Europe/Minsk','Minsk'],
 ['Киев','Украина',50.45,30.52,'Europe/Kiev','Kyiv'],
 ['Алматы','Казахстан',43.25,76.93,'Asia/Almaty','Almaty'],
 ['Новосибирск','Россия',55.03,82.92,'Asia/Novosibirsk','Novosibirsk'],
 ['Екатеринбург','Россия',56.84,60.6,'Asia/Yekaterinburg','Yekaterinburg'],
 ['Казань','Россия',55.79,49.12,'Europe/Moscow','Kazan'],
 ['Лондон','Великобритания',51.51,-.13,'Europe/London','London'],
 ['Париж','Франция',48.856,2.35,'Europe/Paris','Paris'],
 ['Нью-Йорк','США',40.71,-74.006,'America/New_York','New York']
].map(([name,country,latitude,longitude,timezone,alias])=>({name,country,latitude,longitude,timezone,alias}))
let selected,options=[],active=-1,timer,version=0
const norm=s=>s.trim().toLowerCase().replaceAll('ё','е')
function hide(){
 list.hidden=true;city.setAttribute('aria-expanded','false');city.removeAttribute('aria-activedescendant');active=-1
}
function pick(item){
 selected=item;version++;clearTimeout(timer);city.value=item.name;city.scrollLeft=0;error.textContent='';hide()
}
function show(){
 list.replaceChildren();active=-1
 options.forEach((item,i)=>{
 const btn=document.createElement('button')
 btn.type='button';btn.id='opt'+i;btn.role='option';btn.tabIndex=-1
 btn.textContent=[item.name,item.admin1,item.country].filter(Boolean).join(', ')
 btn.onmousedown=e=>e.preventDefault()
 btn.onclick=()=>pick(item)
 list.append(btn)
 })
 list.hidden=!options.length;city.setAttribute('aria-expanded',String(!list.hidden))
}
city.oninput=()=>{
 const q=norm(city.value),v=++version
 selected=null;clearTimeout(timer);error.textContent='';hide();options=[]
 if(q.length<2)return
 options=local.filter(x=>[x.name,x.alias].some(n=>norm(n).startsWith(q)))
 show()
 timer=setTimeout(async()=>{
 try{
 const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?language=ru&count=10&name='+encodeURIComponent(q),{signal:AbortSignal.timeout(6500)})
 if(!r.ok)throw Error()
 const data=await r.json()
 if(v!==version)return
 for(const x of data.results||[]){
 if(x.timezone&&!options.some(y=>Math.abs(y.latitude-x.latitude)<.12&&Math.abs(y.longitude-x.longitude)<.12&&norm(y.name)===norm(x.name)))options.push(x)
 }
 if(document.activeElement===city)show()
 if(!options.length)error.textContent='Город не найден. Попробуй другое написание.'
 }catch{if(v===version&&!options.length)error.textContent='Поиск недоступен. Проверь подключение и попробуй ещё раз.'}
 },300)
}
city.onfocus=()=>{if(!selected&&options.length)show()}
city.onblur=()=>setTimeout(()=>{if(document.activeElement!==city)hide()},160)
city.onkeydown=e=>{
 if(e.key==='Escape')hide()
 if(list.hidden)return
 if(['ArrowDown','ArrowUp'].includes(e.key)){
 e.preventDefault()
 active=(active+(e.key==='ArrowDown'?1:active<0?0:-1)+options.length)%options.length
 Array.from(list.children).forEach((x,i)=>x.setAttribute('aria-selected',String(active===i)))
 city.setAttribute('aria-activedescendant','opt'+active)
 list.children[active].scrollIntoView({block:'nearest'})
 }
 if(e.key==='Enter'){e.preventDefault();pick(options[Math.max(active,0)])}
}
function warn(field,msg){field.focus();error.textContent=msg}
form.onsubmit=e=>{
 e.preventDefault()
 const [d,m,y]=dateField.value.split('.').map(Number),[h,min]=timeField.value.split(':').map(Number)
 const day=new Date(Date.UTC(y,m-1,d))
 if(!(y>=1900&&day.getUTCDate()===d&&day.getUTCMonth()===m-1&&day.getTime()<Date.now()+86400000))return warn(dateField,'Проверь дату рождения — ДД.ММ.ГГГГ, начиная с 1900 года.')
 if(timeField.value.length!==5||h>23||min>59)return warn(timeField,'Укажи время от 00:00 до 23:59.')
 if(!selected){
 const exact=options.filter(x=>[x.name,x.alias||''].some(n=>norm(n)===norm(city.value)))
 if(exact.length===1)pick(exact[0])
 else return warn(city,'Выбери город из списка.')
 }
 let ms
 try{ms=utc(Date.UTC(y,m-1,d,h,min),selected.timezone)}catch{return warn(city,'Не удалось определить часовой пояс. Попробуй соседний город.')}
 if(!Number.isFinite(ms))return warn(timeField,'В этот день часы переводили. Проверь местное время.')
 if(ms>Date.now())return warn(dateField,'Дата и время рождения ещё не наступили.')
 const chart=natal(ms,selected.latitude,selected.longitude)
 $('chart').textContent=chart.map((x,i)=>['Солнце','Луна','Асцендент'][i]+' — '+signs[x]).join('  /  ')
 $('cards').replaceChildren()
 const pair=[match(chart,0,6),match(chart,6,11)]
 prepareShare(chart,pair)
 for(const {i,name,bio,why} of pair){
 const card=document.createElement('article')
 card.innerHTML='<div class="portrait" role="img" aria-label="'+name+'"></div><b>'+(i<6?'WINX':'W.I.T.C.H.')+'</b><h4>'+name+'</h4><p>'+why+' '+bio+'</p>'
 card.firstChild.style.backgroundPosition=((i%4*103+1.5)/312*100)+'% '+((Math.floor(i/4)*103+1.5)/209*100)+'%'
 portrait(card.firstChild,name)
 $('cards').append(card)
 }
 form.hidden=true;results.hidden=false;document.querySelector('h2').focus({preventScroll:true});window.scrollTo(0,0)
}
$('again').onclick=()=>{results.hidden=true;form.hidden=false;error.textContent='';window.scrollTo(0,0)}
