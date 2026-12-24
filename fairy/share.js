// Render only the public result. Keep birth details out of the exported file.
function loadArt(url){
 return new Promise(resolve=>{
  const img=new Image()
  img.crossOrigin='anonymous'
  img.referrerPolicy='no-referrer'
  const timeout=setTimeout(()=>resolve(null),7500)
  img.onload=()=>{clearTimeout(timeout);resolve(img)}
  img.onerror=()=>{clearTimeout(timeout);resolve(null)}
  img.src=url
 })
}
async function makePNG(chart,pair){
 const images=await Promise.all(pair.map(h=>loadArt(portraits[h.name])))
 const sheet=images.includes(null)?await loadArt('heroes.webp'):null
 await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))])
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=1350
 const c=canvas.getContext('2d'),pink='#ffa6d6',white='#fafafa'
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const font=size=>{c.font=size+'px "Geist Mono", monospace'}
 function label(str,x,y,size,color=white,max=1000){
  font(size);c.fillStyle=color;c.fillText(str,x,y,max)
 }
 function lines(str,size){
  font(size)
  const result=[]
  for(const word of str.split(' ')){
   const prev=result.at(-1)
   if(!prev||c.measureText(prev+' '+word).width>565)result.push(word)
   else result[result.length-1]+=' '+word
  }
  return result
 }
 rect(0,0,1080,1350,'#141414')
 label('WINX × W.I.T.C.H.',44,85,46)
 c.imageSmoothingEnabled=false
 c.drawImage(document.querySelector('.sky canvas'),720,12,318,110)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 chart.forEach((s,k)=>{
  const x=44+k*340
  label(['СОЛНЦЕ','ЛУНА','АСЦЕНДЕНТ'][k],x,158,23,pink)
  label(signs[s],x,209,41,white,320)
 })
 pair.forEach(({i,name,bio,why},k)=>{
  const top=252+k*507
  rect(32,top,1016,489,'#222222')
  const img=images[k]
  if(img){
   const scale=Math.min(350/img.naturalWidth,435/img.naturalHeight)
   const w=img.naturalWidth*scale,h=img.naturalHeight*scale
   c.drawImage(img,229-w/2,top+(489-h)/2,w,h)
  }else if(sheet){
   const w=sheet.width/4,h=sheet.height/3
   c.drawImage(sheet,i%4*w+6,Math.floor(i/4)*h+6,w-12,h-12,60,top+75,340,340)
  }else throw Error('No portrait')
  let size=29,rows=lines(why+' '+bio,size)
  while(rows.length*size*1.24>310&&size>18){size--;rows=lines(why+' '+bio,size)}
  const y=top+(489-rows.length*size*1.24-130)/2
  label(k?'W.I.T.C.H.':'WINX',443,y+22,25,pink)
  label(name,440,y+100,74,white,565)
  rows.forEach((line,n)=>label(line,443,y+150+n*size*1.24,size,white,565))
 })
 label('А кто ты?',44,1316,32,pink)
 c.textAlign='right';label('mdasanek.com/fairy',1036,1316,32)
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('PNG')),'image/png'))
}
function prepareShare(chart,pair){
 const button=$('share'),notice=$('notice')
 notice.textContent=''
 let ready=null
 const pending=makePNG(chart,pair).then(blob=>ready=blob).catch(()=>null)
 function preview(blob){
  const url=URL.createObjectURL(blob)
  $('save').href=url;$('preview').src=url
  $('export').onclose=()=>URL.revokeObjectURL(url)
  $('export').showModal()
 }
 button.onclick=async()=>{
  const current=button.onclick
  if(!ready)notice.textContent='Готовлю PNG…'
  const blob=ready||await pending
  if(current!==button.onclick||results.hidden)return
  notice.textContent=''
  if(!blob){prepareShare(chart,pair);notice.textContent='Не удалось собрать PNG. Попробуй ещё раз.';return}
  if($('export').open)return
  $('send').hidden=true
  try{
   const data={files:[new File([blob],'winx-witch.png',{type:'image/png'})]}
   if(navigator.share&&navigator.canShare?.(data)){
    $('send').hidden=false
    $('send').onclick=async()=>{
     try{await navigator.share(data)}
     catch(e){if(e.name!=='AbortError')$('send').hidden=true}
    }
   }
  }catch{}
  preview(blob)
 }
}
$('dismiss').onclick=()=>$('export').close()
