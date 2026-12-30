function ayaSprite(dir,step,blink,look){
 const spr=document.createElement('canvas');spr.width=40;spr.height=48
 const g=spr.getContext('2d'),ink='#321a29',hair='#5a2c31',sun='#924941',curl='#753837',skin='#ffcfac',cream='#fff0d3',pink='#ff8da9',rose='#b74063'
 const cloth=['#f581a1','#e8ffff','#d58949','#ff9fbe','#a7504b','#fff6ec','#f9c28b','#63435a','#bf9bee','#7c3644','#6a449f','#ed3c71','#f9b7cc','#ffe4c1','#946dae','#ff73af'][look]||pink
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const oval=(x,y,w,h,c)=>{for(let i=-h;i<=h;i++){let a=Math.round(w*Math.sqrt(1-i*i/(h+.35)**2));rect(x-a,y+i,2*a+1,1,c)}}
 const edge=(x,y,w,h,c)=>{oval(x,y,w,h,ink);oval(x,y,w-1,h-1,c)}
 const rows=(x,y,pattern,pal)=>pattern.split('/').forEach((line,i)=>[...line].forEach((v,j)=>{if(pal[v])rect(x+j,y+i,1,1,pal[v])}))
 let side=dir==='left'||dir==='right',back=dir==='up',s=step===1?1:step===3?-1:0
 if(dir==='left'){g.translate(40,0);g.scale(-1,1)}
 for(let n of [-1,1]){
 let x=20+n*(side?1:4)+(side?n*s*4:0),y=43-(n*s<0?2:0)
 rect(x-2,y-6,5,7,ink);rect(x-1,y-5,3,5,cream)
 rect(x-3+(side?1:0),y-1,7,4,ink);rect(x-2+(side?1:0),y,5,1,'#a55743');rect(x-1,y,2,1,'#ffc266')
 }
 g.translate(0,s?-1:0)
 let center=side?17:20
 edge(center,21,15,16,hair)
 for(let n of [-1,1]){
 let x=center+n*12+s
 edge(x,27,5,8,hair);edge(x-n,33,5,5,hair);rect(x-3,26,2,5,curl);rect(x-2,32,2,3,sun)
 }
 edge(20,33,8,8,cloth);rect(14,37,13,3,ink);rect(15,37,11,2,'#763245')
 if(!side){for(let n of [-1,1]){
 let x=20+n*8,y=33+n*s*2;edge(x,y+2,2,3,skin);edge(x,y-1,3,4,cloth);rect(x-1,y,3,1,cream)
 }}
 else{edge(19-s*4,35,2,3,skin);edge(19-s*3,32,3,4,cloth)}
 if(!back&&!side){rect(17,30,7,1,cream);rect(19,31,3,2,cream);rect(20,33,1,2,cream);rect(15,35,11,1,'#ffffff80')}
 edge(center,16,15,13,hair)
 if(!back){
 let cx=side?24:20
 edge(cx,20,side?10:12,10,skin);oval(cx,21,side?9:11,7,'#ffdbbb')
 let glasses=['.######.','#......#','#..eee.#','#..weo.#','#..ggg.#','.#....#.','..####..'].join('/')
 for(let x of side?[26]:[11,22]){
 rect(x,25,4,1,'#f48d83')
 rows(x,18,glasses,{'#':'#241622',e:blink?null:'#3b2528',g:blink?null:'#9d993d',w:blink?null:'#fff',o:blink?null:'#654721'})
 if(blink)rect(x+2,21,4,1,ink)
 }
 rect(side?17:18,20,side?10:5,1,ink)
 rect(side?30:19,26,2,1,'#a14c4a')
 oval(center,11,12,6,hair)
 for(let [x,y,w,h] of (side?[[13,18,6,9],[19,14,5,6],[24,13,4,4],[29,13,2,4]]:[[9,16,3,6],[13,13,4,5],[18,11,4,5],[23,12,3,5],[29,14,3,4]])){
 oval(x,y,w,h,hair);rect(x-1,y-2,2,3,sun)
 }
 if(side){oval(19,23,2,2,skin);rect(19,25,1,2,'#ffc867')}
 }else{
 edge(20,26,14,12,hair)
 for(let x=9;x<=31;x+=5){oval(x,22,3,11,curl);oval(x+1,23,2,10,hair);rect(x-1,15,2,2,sun)}
 }
 for(let n of [-1,1]){rect(center+n*9-1,8,3,2,sun);rect(center+n*7,7,2,1,'#c37059')}
 let bx=side?5:back?12:4
 rows(bx,2,'..###.......###../.#ppp##...##ppp#./#phhppp###ppphhp#/#phppprppprppphp#/#ppprrphppprrppp#/#pprrpprrrpprrpp#/.#rrpp#ppp#pprr#./..####r###r####../....#pp#.#pp#..../...#pp#...#pp#.../...###.....###...',{'#':ink,p:pink,r:rose,h:'#ffe2db'})
 if([9,14].includes(look))edge(side?14:8,21,4,5,pink)
 return spr
}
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
 $('#little').append(ayaSprite('down',0,false,d.look))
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

