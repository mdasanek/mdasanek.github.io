const portraits={
 'Вилл':'https://static.wikia.nocookie.net/witch/images/e/e5/Will_Vandom2.png/revision/latest?cb=20161013235446',
 'Хай Лин':'https://static.wikia.nocookie.net/witch/images/3/3b/Untitled_42.png/revision/latest?cb=20130916102832',
 'Тарани':'https://static.wikia.nocookie.net/witch/images/e/e9/Taranee2.png/revision/latest?cb=20161014000853',
}
function portrait(el,name){
 if(!portraits[name])return
 const img=new Image()
 img.alt=name
 img.referrerPolicy='no-referrer'
 img.onload=()=>{el.style.background='none';el.replaceChildren(img)}
 img.src=portraits[name]
}
