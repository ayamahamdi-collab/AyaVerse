let folded=false,position=null
function folder(n){
const color=['#ff94b1','#ffe088','#9ce1cc','#bab1fa','#ffc28f','#a1dafe'][n]
return `<svg aria-hidden="true" width="54" height="48" viewBox="0 0 27 24" shape-rendering="crispEdges"><path fill="#512739" d="M2 3h10v2h12v2h2v14H1V4h1z"/><path fill="${color}" d="M3 5h8v2h12v10H3z"/><path fill="#fff8db" d="M5 8h17v5H5z"/><path fill="#512739" d="M1 10h12V9h13v12H1z"/><path fill="${color}" d="M3 12h11v-1h10v8H3z"/><path fill="#fff6df" d="M11 13h2v1h1v-1h2v3h-1v1h-1v1h-1v-1h-1v-1h-1z"/><path fill="#fff9" d="M4 13h4v1H4z"/></svg>`
}
function home(){
return `<div class="files">${[19,0,2,9,16,15].map((i,n)=>goBtn(i,folder(n)+'<span>'+t(rooms[i])+'</span>','file')).join('')}</div>
<article id="welcome" ${folded?'hidden':''}>
<div class="caption"><span>♥　AyaVerse.exe</span><button onclick="foldDesk()" aria-label="Minimize">−</button><button onclick="foldDesk()" aria-label="Close">×</button></div>
<div class="note"><div id="little"></div><div><strong>Aya<span>Verse</span></strong><p>${esc(val('Introduction'))}</p></div></div>
<div class="actions">${goBtn(13,t('My Story'))}${goBtn(15,t('Explore My Universe')+' →')}</div></article>`
}
function foldDesk(){folded=!folded;$('#welcome').hidden=folded;$('.task').setAttribute('aria-pressed',!folded)}
function clockDesk(){const el=$('#deskTime');if(el)el.textContent=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}
setInterval(clockDesk,10000)
function mountDesk(){
 const controls=head.querySelector('.row')
 head.replaceChildren()
 head.insertAdjacentHTML('afterbegin',btn('♥ AyaVerse','menu()','start')+btn('▣ '+(page<0?'AyaVerse.exe':t(rooms[page])),page<0?'foldDesk()':'go(-1)','task',page<0?'AyaVerse':'Desktop'))
 head.append(controls)
 head.insertAdjacentHTML('beforeend','<time id="deskTime"></time>');clockDesk()
 if(page>=0){main.insertAdjacentHTML('afterbegin','<div class="caption"><span>✦ '+t(rooms[page])+'</span>'+btn('×','go(-1)','','Desktop')+'</div>');return}
 $('#little').innerHTML=img(d.look,true)
 const box=$('#welcome'),bar=box.firstElementChild
 function move(x,y){position=[Math.max(0,Math.min(x,innerWidth-box.offsetWidth)),Math.max(0,Math.min(y,innerHeight-head.offsetHeight-box.offsetHeight))];Object.assign(box.style,{transform:'none',left:position[0]+'px',top:position[1]+'px'})}
 if(position&&!folded)move(...position)
 bar.onpointerdown=e=>{
 if(e.target.closest('button')||innerWidth<720)return
 const r=box.getBoundingClientRect();bar.setPointerCapture(e.pointerId)
 bar.onpointermove=v=>move(r.left+v.clientX-e.clientX,r.top+v.clientY-e.clientY)
 bar.onlostpointercapture=()=>bar.onpointermove=null
 }
}
window.addEventListener('resize',()=>{position=null;$('#welcome')?.removeAttribute('style')})

