const Slimes = (() => {
  const shapes = [
    ['베레모','M21 41Q14 27 38 21Q63 13 77 28Q83 36 65 41L62 45L29 47Z'],
    ['캡','M21 43Q18 14 49 17Q68 18 72 36Q93 36 91 44L63 42L28 48Z'],
    ['왕관','M23 43L17 16L36 28L47 8L58 27L77 13L69 42Z'],
    ['버킷햇','M16 44L24 35L29 16Q47 12 65 18L70 34L80 42Q56 50 16 44Z'],
    ['마법사 모자','M14 44L31 35L50 6L66 9L55 15L65 33L81 38Q62 48 14 44Z'],
    ['비니','M21 40Q18 18 39 13Q45 3 53 10Q72 14 74 36L76 41L25 47Z'],
    ['바이저','M21 34Q47 25 70 30L75 36Q94 37 89 44L63 39L22 45Z'],
    ['토끼 후드','M20 44Q17 28 32 24Q19 3 29 2Q37 0 42 24L51 23Q55 0 63 3Q70 5 63 26Q77 30 76 42Z'],
    ['카우보이 모자','M12 30Q16 37 27 35L31 16Q35 12 43 19Q54 11 60 15L68 33Q78 35 84 24Q91 48 51 45Q16 49 12 30Z'],
    ['셰프 모자','M29 45L27 32Q8 28 19 16Q24 11 33 14Q36 1 48 6Q55 8 57 13Q71 5 78 18Q83 29 66 32L65 42Z'],
    ['고양이 후드','M19 44L18 10Q20 7 37 23Q48 19 58 21L75 6L74 41Q47 48 19 44Z'],
    ['실크햇','M14 42L30 36L24 9Q47 3 64 8L66 33L80 34Q85 45 14 45Z']
  ];
  const trims = [
    ['유성','#7baed5','M45 21l2 5 6 1-5 3 1 6-5-4-5 2 2-5-4-4 6 0z'],
    ['하트','#f497a8','M44 34Q31 25 38 21Q42 19 45 24Q51 16 55 22Q59 26 44 34Z'],
    ['클로버','#a3dba8','M46 30Q31 30 38 22Q41 20 44 24Q42 14 49 18Q53 20 50 24Q59 20 57 28Q55 33 48 29L44 36Z'],
    ['초승달','#838ac9','M51 17Q41 27 55 31Q45 40 39 30Q34 20 51 17Z'],
    ['리본','#f6bc80','M34 20L45 25L56 19L55 33L45 29L35 35Z'],
    ['번개','#b5cbd0','M46 17H55L48 24H55L40 37L44 28H38Z'],
    ['튤립','#8ccdc5','M37 20L42 23L46 18L49 23L55 20Q55 31 47 31L47 36H44V31Q37 30 37 20Z']
  ];
  const hats = [{name:'모자 벗기',shape:'',trim:''}];
  for (const [shapeName,shape] of shapes) for (const [trimName,fill,trim] of trims)
    hats.push({name:trimName+' '+shapeName,shape,fill,trim});
  function clean(look) {
    return {color:/^#[0-9a-f]{6}$/i.test(look?.color)?look.color:'#7ed6c8',
      hat:Number.isInteger(look?.hat)&&hats[look.hat]?look.hat:0};
  }
  function saved(){try{return clean(JSON.parse(localStorage.getItem('slime-look-v1')))}catch{return clean()}}
  function image(look) {
    const {color,hat}=clean(look), item=hats[hat];
    const accessory=hat ? '<g transform="rotate(-6 48 40)" stroke="#384552" stroke-width="2" stroke-linejoin="round"><path fill="'+item.fill+'" d="'+item.shape+'"/><path fill="#fff5bc" stroke-width="1" d="'+item.trim+'"/></g>' : '';
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><radialGradient id="j" cx=".34" cy=".22" r=".85"><stop stop-color="#fff"/><stop offset=".28" stop-color="'+color+'"/><stop offset=".79" stop-color="'+color+'"/><stop offset="1" stop-color="#547a91"/></radialGradient></defs><ellipse cx="48" cy="84" rx="33" ry="5" fill="#849ba6" opacity=".25"/><path d="M8 69Q9 58 17 52Q20 33 41 30Q65 24 75 45Q80 57 86 63Q95 81 76 83Q65 89 49 83Q35 90 23 83Q5 85 8 69Z" fill="url(#j)" stroke="#475967" stroke-width="2.5"/><ellipse cx="31" cy="46" rx="9" ry="4" fill="#fff" opacity=".8" transform="rotate(-24 31 46)"/><g fill="#334356"><ellipse cx="36" cy="61" rx="3.7" ry="5.3"/><ellipse cx="60" cy="61" rx="3.7" ry="5.3"/></g><g fill="white"><circle cx="35" cy="59" r="1.4"/><circle cx="59" cy="59" r="1.4"/></g><path d="M43 67Q48 74 54 66" fill="none" stroke="#455668" stroke-width="2.4" stroke-linecap="round"/><g fill="#f6b7bf"><ellipse cx="27" cy="67" rx="5" ry="2"/><ellipse cx="69" cy="67" rx="5" ry="2"/></g>'+accessory+'<path d="M83 27l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM11 41l1 4 4 1-4 2-1 4-2-4-4-2 4-1z" fill="#fffbe3" stroke="#849aad" stroke-width="1"/></svg>';
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  return {hats,image,clean,saved};
})();
