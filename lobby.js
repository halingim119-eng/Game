const el = id => document.getElementById(id);
let look = Slimes.saved();
const nick = el('nickname');
nick.value = localStorage.getItem('slime-rumble-name') || '';
nick.oninput = () => localStorage.setItem('slime-rumble-name', nick.value);
const grid = el('profileGrid');
function refresh() {
  el('cardImage').src = Slimes.image(look);
  el('color').value = look.color;
  for (const button of grid.children) {
    const hat = Number(button.dataset.hat);
    button.firstChild.src = Slimes.image({...look,hat});
    button.setAttribute('aria-pressed',String(hat===look.hat));
  }
  for(const swatch of el('swatches').children)
    swatch.setAttribute('aria-pressed',String(swatch.dataset.color===look.color));
}
function change(part) {
  look = Slimes.clean({...look,...part});
  localStorage.setItem('slime-look-v1',JSON.stringify(look));
  refresh();
}
for(const [hat,item] of Slimes.hats.entries()){
  const button=document.createElement('button'), pic=new Image();
  button.className='profile-thumb-card';button.dataset.hat=hat;
  pic.alt='';pic.className='profile-thumb-img';
  button.append(pic,document.createTextNode(item.name));
  button.onclick=()=>change({hat});
  grid.append(button);
}
for(const [name,color] of Object.entries({민트:'#7ed6c8',복숭아:'#ffad98',레몬:'#f6d779',하늘:'#91cafa',딸기:'#ef9ec0',라임:'#b9df80',은빛:'#bdcbd5'})){
  const b=document.createElement('button');
  b.title=name;b.setAttribute('aria-label', name);b.className='color-dot';
  b.style.backgroundColor=color;b.dataset.color=color;b.onclick=()=>change({color});
  el('swatches').append(b);
}
el('color').oninput=e=>change({color:e.target.value});
function picker(open) {
  el('defaultUserListUI').hidden=open;
  el('profilePickerUI').style.display=open?'flex':'none';
  (open?el('closeProfilePickerBtn'):el('changeProfileBtn')).focus();
}
el('cardImage').onclick=el('changeProfileBtn').onclick=()=>picker(true);
el('closeProfilePickerBtn').onclick=()=>picker(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')picker(false)});
function resize(){el('mainContainer').style.transform='scale('+Math.min(innerWidth/940,innerHeight/530)+')'}
addEventListener('resize',resize);resize();refresh();
const clientId=crypto.randomUUID();
function showPlayers(players){
  const rows=players.map(p=>{
    const row=document.createElement('div'),group=document.createElement('div'),pic=new Image(),name=document.createElement('span');
    row.className='user-item';group.className='user-info';pic.className='user-avatar-mini';pic.alt='';
    pic.src=Slimes.image(p.data?.look);name.className='user-name';
    name.textContent=(typeof p.data?.name==='string'&&p.data.name.slice(0,16))||'익명의 슬라임';
    group.append(pic,name);row.append(group);return row;
  });
  el('userListContainer').replaceChildren(...rows);el('onlineCountText').textContent=rows.length+'명';
}
async function poll(){
  let delay=1800;
  try{
    const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json','X-Server-Id':SERVER,'X-API-Key':KEY},body:JSON.stringify({room:'slime-arena',clientId,data:{kind:'lobby',name:nick.value,look}}),signal:AbortSignal.timeout(8000)});
    if(!r.ok)throw Error();
    showPlayers((await r.json()).participants);
  }catch{el('onlineCountText').textContent='재연결 중';delay=5000}
  setTimeout(poll,delay);
}
showPlayers([{data:{name:nick.value,look}}]);poll();
