{
const ctx=document.querySelector('canvas').getContext('2d')
function dot(x,y,c,w=1,h=1){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
const white='#fff8ff',light='#ffd6ef',pink='#ff9bd6',mid='#ff61b6',deep='#cd3989',dark='#87366b'
function star(x,y,n,c){
 for(let i=-n;i<=n;i++){
 const w=Math.floor(n*.72/(Math.abs(i)+1.1))
 dot(x-w,y+i,c,2*w+1)
 }
}
for(const [x,y,n,c] of [[6,27,2,pink],[22,8,1,white],[14,17,0,light],[29,42,4,white],[43,47,1,pink],[54,8,3,pink],[68,3,0,white],[88,6,2,white],[109,10,1,light],[119,4,0,pink],[133,39,3,pink],[148,17,4,white],[154,33,1,pink],[104,46,2,white],[18,39,0,white],[61,45,0,pink],[81,51,0,white],[138,10,0,white],[126,46,0,white]])star(x,y,n,c)
function poly(c,...v){
 for(let y=0;y<55;y++){
 let xs=[]
 for(let i=0;i<v.length;i+=2){
 let j=(i+2)%v.length
 if((v[i+1]>y)!=(v[j+1]>y))xs.push(Math.round(v[i]+(v[j]-v[i])*(y-v[i+1])/(v[j+1]-v[i+1])))
 }
 xs.sort((a,b)=>a-b)
 for(let i=0;i<xs.length;i+=2)dot(79+xs[i],y,c,xs[i+1]-xs[i]+1)
 }
}
function half(){
 poly(pink,10,24,24,18,37,16,53,10,51,18,46,23,49,22,46,28,39,32,41,32,37,36,31,38,23,38,14,34)
 poly(white,11,26,26,19,39,17,51,12,49,18,43,23,29,26,42,25,46,24,43,28,36,31,23,31,37,33,33,36,25,37,15,33)
 poly(light,14,29,31,22,44,19,33,24,22,28,38,28,28,30,18,31,31,35,22,35)
 poly(deep,0,17,6,12,14,12,20,18,20,26,17,31,0,47)
 poly(pink,0,19,7,13,13,13,19,19,19,25,16,30,0,45)
 poly(mid,0,23,10,17,17,20,17,26,0,44)
 poly(deep,0,43,10,28,17,25,15,29)
 poly(light,0,20,7,14,13,14,17,18,10,16)
 poly(pink,0,23,10,17,7,27,0,39)
}
half();ctx.translate(159,0);ctx.scale(-1,1);half()
star(89,21,4,white);dot(94,18,white,2,2);dot(66,25,light,2,3)
}
