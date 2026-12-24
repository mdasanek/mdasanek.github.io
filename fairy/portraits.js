const portraits={
 'Корнелия':'https://static.wikia.nocookie.net/witch/images/9/9f/Cornelia2.png/revision/latest?cb=20161014001957',
 'Ирма':'https://static.wikia.nocookie.net/witch/images/e/e4/Tyyyyy_grfthyth.png/revision/latest?cb=20130916122834',
 'Блум':'https://static.wikia.nocookie.net/winx/images/0/07/Bloom4_%2813%29.png/revision/latest?cb=20251017091038',
 'Стелла':'https://static.wikia.nocookie.net/winx/images/3/37/Outfits_-_Stella_-_Season_1_-_Basic_1.png/revision/latest?cb=20170126122613',
 'Лейла':'https://static.wikia.nocookie.net/winx/images/9/91/Winx_Aisha_Explorer_outfit_season_2.png/revision/latest?cb=20260525121731',
 'Муза':'https://static.wikia.nocookie.net/winx/images/d/dc/StrongMusa.png/revision/latest?cb=20260429114132',
 'Флора':'https://static.wikia.nocookie.net/winx/images/d/d3/%D0%A4%D0%BB%D0%BE%D1%80%D0%B0_1_%D1%81%D0%B5%D0%B7%D0%BE%D0%BD.png/revision/latest?cb=20200917133452',
 'Текна':'https://static.wikia.nocookie.net/winx/images/6/6d/Tecna_season_1_civilian.png/revision/latest?cb=20210807211335',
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
