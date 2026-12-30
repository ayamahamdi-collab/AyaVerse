const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog'),aside=$('aside'),head=$('header')
const defaultsSkills=defaults().lists.Skills.map(r=>r.Title)
let d=defaults(),page=-1,key='',show=true,db,volatile=false,toastTimer,simple=false,comeback=false
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const t=s=>translations[s]?.[d.lang-1]||s, val=(k)=>d.profile[k]===profile[k]?t(profile[k]):d.profile[k], date=(x=new Date)=>new Date(+x-x.getTimezoneOffset()*60000).toISOString().slice(0,10)
const btn=(label,action,c='',title='')=>`<button type="button" class="${c}" onclick="${esc(action)}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${label}</button>`
const goBtn=(i,label=t(rooms[i]),c='')=>btn(label,`go(${i})`,c+(page===i?' active':''))
const img=(i,avatar=false)=>avatar&&i===0&&!d.avatars[i]?'<img class="sprite ayaDefault" src="assets/mascot.png" alt="Pixel Aya with chestnut hair, green eyes and headphones">':avatar&&d.avatars[i]?`<img class="sprite" src="${esc(d.avatars[i])}" alt="Aya">`:`<span aria-hidden="true" class="sprite ${avatar?'pixel':''}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`
const bow=`<svg viewBox="0 0 64 54" width="45" fill="#efadc1" stroke="#a95e74" stroke-width="1.6" stroke-linejoin="round"><path d="M28 22Q23 39 9 45L19 44 22 51Q32 41 32 24L35 24Q35 43 46 51L48 43 57 44Q42 35 38 21Z"/><path d="M30 18Q4 -7 4 12L3 28Q5 37 30 24M35 18Q61 -7 61 12L62 28Q59 37 35 24"/><path d="M10 16L27 21 12 25M54 16L37 21 52 25" fill="#ce7892"/><rect x="26" y="14" width="12" height="14" rx="5"/></svg>`
const logo=`Aya<em>Verse</em>`
function toast(s){let o=$('output');o.textContent=s;o.className='on';clearTimeout(toastTimer);toastTimer=setTimeout(()=>o.className='',3200)}
function celebrate(s){act('celebrate',15);toast('✦ '+s+' ✦');aside.classList.add('jump');setTimeout(()=>aside.classList.remove('jump'),1600)}
function pop(html,c=''){modal.className=c;modal.innerHTML=btn('×','modal.close()','close',t('Close'))+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function save(){
if(db){try{let tr=db.transaction('state','readwrite');tr.objectStore('state').put(d,1);tr.onabort=()=>toast('Storage full · Export a backup now');return}catch{}}
try{localStorage.setItem('aya-v1',JSON.stringify(d))}catch{volatile=true;toast('Unavailable storage · Export before closing')}
}
async function init(){
try{db=await new Promise((ok,no)=>{let r=indexedDB.open('AyaVerse',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>ok(r.result);r.onerror=no});let v=await new Promise((ok,no)=>{let r=db.transaction('state').objectStore('state').get(1);r.onsuccess=()=>ok(r.result);r.onerror=no});if(v)d=v;else d=JSON.parse(localStorage.getItem('aya-v1'))||d}catch{try{d=JSON.parse(localStorage.getItem('aya-v1'))||d}catch{volatile=true}}
if(location.hash==='#lab')go(0);else render();tick()
}
function intro(){pop(`<div class="book"><div class="cover">✧<h2>AyaVerse</h2>${img(15)}✧</div><h2>${logo}</h2><i>${esc(val('Subtitle'))}</i><p>${esc(val('Motto'))}</p>${img(13,true)}${btn(t('Enter AyaVerse'),'modal.close()','primary')}</div>${btn(t('Skip intro'),'modal.close()')}`,'intro')}
function go(i,k=''){
if(show&&([11,18].includes(i)||privateKeys.includes(k)))return
modal.close();page=i;simple=comeback=false;key=k||tools[i]?.split('|').find(allowed)||''
if(!show&&i>=0&&i<13&&!d.visited.includes(i)){d.visited.push(i);save();if(d.visited.length===13)celebrate('All rooms discovered! Open your Collection Book.')}
render();act(i<0?'wave':'walk',i<0?13:d.look);window.scrollTo(0,0);main.getAnimations().forEach(a=>{a.cancel();a.play()})
}
function allowed(k){return !show||!privateKeys.includes(k)}
function render(){
document.documentElement.lang=['en','fr','ar','kab','kab-Tfng'][d.lang];document.documentElement.dir=d.lang===2?'rtl':'ltr'
document.body.className=(d.theme?'night ':'')+(simple?'minimal ':'')+(page===9?'mode'+d.mode:'')
head.innerHTML=goBtn(-1,bow+'<span>'+logo+'</span>','logo')+`<nav>${[-1,13,15,19,9].map((i,j)=>goBtn(i,t(['Home','My Story','Universe','Creations','Study Club'][j]))).join('')}</nav><div class="row">${btn(d.theme?'☀':'☾','d.theme^=1;save();render()','round',t('Theme'))}<select aria-label="Language" onchange="d.lang=+this.value;save();render();if(d.lang>2)toast('Kabyle · Translation pending review')">${['EN','FR','العربية','Taqbaylit *','ⵜⴰⵇⴱⴰⵢⵍⵉⵜ *'].map((l,i)=>`<option value="${i}" ${d.lang===i?'selected':''}>${l}</option>`).join('')}</select>${show?btn(t('Exit presentation'),'present()','pill'):btn('⚙','go(18)','round',t('Settings'))}${btn('☰','menu()','round',t('Menu'))}</div>`
aside.className=d.side?'left':'';aside.innerHTML=d.hide||show?'':btn(img(d.look,true)+d.acc.map((n,i)=>`<b style="right:${i*18}px">${access[n]}</b>`).join(''),'companion()','mascot','Pixel Aya')
document.body.classList.toggle('desk',page<0)
main.innerHTML=page<0?home():room()
mountDesk()
tickDisplay()
}
function menu(){pop(`<h2>${t('Menu')}</h2><div class="grid">${rooms.map((r,i)=>show&&[11,18].includes(i)?'':goBtn(i,t(r),'pill')).join('')}</div>`)}
let actionTimeout
function act(state,i,delay=1750){
let b=$('.mascot');if(!b)return
clearTimeout(actionTimeout)
let a=b.firstElementChild
a.outerHTML=i<0?'<span class="face" style="background-position:'+(['98% 40%','76% 40%','98% 10%','76% 10%'][-i-1])+'"></span>':img(i,true)
b.className='mascot '+state
actionTimeout=setTimeout(()=>{if(b.isConnected){b.firstElementChild.outerHTML=img(d.look,true);b.className='mascot'}},delay)
}
let idle=0
setInterval(()=>{if(!modal.open&&!show&&!simple&&!document.hidden){
if(page===9&&d.timer?.end)act('type',9,5900)
else if(page===4||key==='Books')act('read',10,3600)
else if(page===1)act('think',-2)
else if(page===12)act('wave',13)
else if(++idle%6===0)act('sleep',12,3200)
else if(idle%3===0)act('blink',-4,450)
}},6400)
function companion(){pop(img(d.look,true)+`<h2>${page===9?'Time to romanticize studying!':page<0?'Welcome back to our little universe!':"Let’s explore "+esc(t(rooms[page]))+'!'}</h2>`+goBtn(12)+goBtn(17)+btn(t('Move'),'d.side=!d.side;save();render();modal.close()')+btn(t('Hide'),'d.hide=true;save();render();modal.close()'))}

function room(){
let i=page,p=d.profile
let top=`<div class="bar">${(i===15?goBtn(-1,'← '+t('Home')):goBtn(15,'← '+t('My Universe')))}${goBtn(16)}${goBtn(17)}${show?'':btn('✎ '+t('Edit'),'editRoom()')}</div><section class="banner" style="--h:${[330,267,25,340,30,5,350,42,100,315,340,265,335][i]||345}">${img(i<16?i:13)}<div><small>${esc(i===9?val('Tagline'):'AyaVerse')}　✦　${String(i+1).padStart(2,'0')}</small><h2>${t(rooms[i])}</h2><div class="notes">${esc(d.desc[i]===desc[i]?t(desc[i]):d.desc[i])}</div></div>${img(i<13?i:13,true)}${!show&&i<13&&!d.found.includes(i)?btn('✦','findItem()','gem','?'):''}</section>`
let tabs=tools[i]?split(tools[i]).filter(allowed):[]
return top+(i===16?branchTree():i===15?mapView():i===18?settings():i===17?collection():i===14||i===12?wardrobe():i===13?`<h3>${esc(p.Name)} · ${esc(p.Location)}</h3><p>${esc(val('Education'))}</p>${goBtn(16,t('Skill Tree'),'pill')}`:i===9?show?'<img width="280" src="assets/study.png" alt="Study Aya">':study():i===8&&!show?btn(t('Vision board'),"go(11,'Vision board')",'pill'):i===1&&!show?btn(t('Research'),"go(11,'Research')",'pill'):'')+(tabs.length?`<section class="desk"><div class="tabs">${tabs.map((k,j)=>btn((i===11?img([13,14,8,4,0,11,9,7,1][j]):'')+t(k),`go(${i},'${k}')`,key===k?'active':'')).join('')}</div>${key==='Projects'?labApps():''}${listView()}</section>`:'')
}
function mapView(){return `<div class="map">${butterfly()}${rooms.slice(0,13).map((r,i)=>i===11&&show?'':goBtn(i,img(i)+t(r)+(!show&&d.visited.includes(i)?' ✓':''))).join('')}</div>`}
const access=['🎀','👓','📚','💻','🎧','👜','🌸','🪄'],treasures=['Golden key','Rose butterfly','Secret book','Silk ribbon']
function unlocked(i){return i===10?d.visited.length>=4:i===11?d.visited.length>=8:i===15?d.visited.length===13:true}
function wardrobe(){return (page===12&&!show?`<div class="tabs">${access.map((a,i)=>btn(a,`toggleAcc(${i})`,d.acc.includes(i)?'active':'')).join('')}</div>`:'')+`<div class="grid">${looks.map((l,i)=>`<div>${btn(img(i,true)+(page===12&&!unlocked(i)?'◇ '+({10:4,11:8,15:13}[i])+' rooms':l+' Aya'),page===14?`go(${[0,1,2,3,4,5,6,3,8,9,4,7,12,13,0,7][i]})`:`wear(${i})`,page===12&&d.look===i?'active':'')}${show?'':btn('✎',`avatar(${i})`,'','Change portrait')}</div>`).join('')}</div>`}
function toggleAcc(i){d.acc=d.acc.includes(i)?d.acc.filter(x=>x!==i):[...d.acc.slice(-2),i];save();render()}
function wear(i){if(show)return pop(img(i,true)+'<h2>'+looks[i]+' Aya</h2>');if(!unlocked(i))return toast('Visit more rooms to unlock');d.look=i;d.hide=false;save();render();celebrate(looks[i]+' Aya')}
function findItem(){d.found.push(page);save();render();act('surprise',-3);celebrate(treasures[page%4]+' · Every great creation starts with curiosity.')}
function collection(){if(show)return goBtn(7);return `<h3>${d.visited.length} / 13　·　${d.found.length} ✦</h3><progress max="13" value="${d.visited.length}"></progress><div class="grid">${rooms.slice(0,13).map((r,i)=>goBtn(i,(d.found.includes(i)?img([11,8,4,3][i%4])+treasures[i%4]:'◇ ?')+'<br>'+t(r))).join('')}</div>${badges()}${goBtn(12,looks.filter((_,i)=>unlocked(i)).length+' / 16 · '+t('Wardrobe'),'pill')}${d.visited.length===13?btn('✦ The hidden observatory',"pop(img(15)+'<h2>One girl. Infinite possibilities.</h2>'+img(15,true)+'<p>You opened every door. The next one is yours to invent.</p>')",'primary'):''}`}
const media=f=>`<div>${f.data.startsWith('data:image/')?`<button type="button" onclick="zoom(this)"><img class="sample" src="${esc(f.data)}" alt="${esc(f.name)}"></button>`:f.data.startsWith('data:video/')?`<video controls src="${esc(f.data)}"></video>`:''}<a download="${esc(f.name)}" href="${esc(f.data)}">↓ ${esc(f.name)}</a></div>`
function zoom(b){pop(`<img style="width:100%" src="${b.firstChild.src}" alt="Preview">`,'large')}
const linuxLinks=()=>`<div class="row labLinks"><a href="lab/se-project.html" target="_blank" rel="noopener">Reservation demo ↗</a><a href="lab/hogwarts_express_final.html" target="_blank" rel="noopener">Hogwarts Express ↗</a><a href="lab/MiniProjet_SE2_Aya_Mahamdi_G2.zip" download>Download project ZIP ↓</a></div>`
const linux=()=>`<p>Three agencies share five routes with 40 seats each. What happens when two counters reach for the same seat?</p>
<ol>${['Start with 12 unsynchronized threads. Checking availability separately from writing a booking leaves a race window.','Compare a global mutex with one mutex per route. Independent routes can progress together while shared totals need their own protection.','Compare reader priority, a semaphore turnstile and POSIX read/write locks. Heavy consultation traffic can leave writers waiting.','Feed each agency through an eight-slot queue. A separate thread drains the 64-slot log queue.','Reserve both legs under two locks, always taking the lower route number first to prevent circular waiting.','Combine 300 reservations, 50 cancellations, 500 queries and 20 round trips. The final log queue has 256 slots. SIGINT requests shutdown and sentinel operations stop consumers.'].map((v,i)=>`<li>${v}<details><summary>part${i+1}.c · ${t('Source')} + ${t('Screenshot')}</summary><img src="assets/${i}.png" alt="Terminal output"><pre dir="ltr">${esc(sources[i])}</pre></details></li>`).join('')}</ol><p>GCC · -Wall -Wextra -pthread. Aya’s report records 870 log entries under WSL. The final code compares ticket totals with occupancy and scans for repeated client IDs within a route. These checks alone cannot establish correctness for every thread schedule.</p>`
function visibleProject(r){return key!=='Projects'||!['Business Websites','Future Creations'].includes(r.Title)}
function listView(){let list=d.lists[key].filter(visibleProject),cats=[...new Set(list.flatMap(r=>[r.Subject,r.Category,r.Status,r.Technologies,r.State]).filter(Boolean))]
return `<div class="row toolbar"><input id="search" placeholder="${t('Search')}" aria-label="Search" oninput="filterList()"><select id="cat" onchange="filterList()" aria-label="Filter"><option value="">${t('All')}</option>${cats.map(c=>`<option value="${esc(c)}">${esc(t(c))}</option>`).join('')}</select>${show?'':btn('♡',"this.classList.toggle('active');filterList()",'fav','Favorites')+btn('＋ '+t('Add'),'edit()','primary')}</div><div id="entries" class="${key}">${rows()}</div>`}
function filterList(){$('#entries').innerHTML=rows($('#search').value.toLowerCase(),$('#cat').value,!!$('.fav.active'))}
function rows(q='',cat='',fav=false){
let list=d.lists[key],ids=list.map((r,i)=>i).filter(i=>{let {Files,...v}=list[i];return visibleProject(v)&&(!fav||v.favorite)&&(!cat||Object.values(v).includes(cat))&&Object.values(v).join(' ').toLowerCase().includes(q)})
if(key==='Notebooks')return [...new Set(ids.map(i=>list[i].Subject||'General'))].map(subject=>'<h3>▱ '+esc(subject)+'</h3>'+ids.filter(i=>(list[i].Subject||'General')===subject).map(entry).join('')).join('')||'<p>'+t('Empty collection')+'</p>'
if(key==='Tasks')return `<div class="board">${split('To do|In progress|Completed').map(s=>`<div><h3>${t(s)}</h3>${ids.filter(i=>list[i].Status===s).map(entry).join('')}</div>`).join('')}</div>`
return ids.map(entry).join('')||`<div class="empty">${img(page<13?page:13)}${t('Empty collection')} · ${t(key)}</div>`
}
function entry(i){
let r=d.lists[key][i],files=r.Files||[],contact=r.Address,checks=r.Checklist?.split('\n').filter(Boolean)||[]
return `<details class="entry ${r.Status==='Future'?'future':''}" id="r${i}" ${['Vision board','Artworks','Tasks','Cakes','Achievements','Mood board'].includes(key)?'open':''}><summary>${key==='Dreams'?'❀ ':key==='Achievements'?'✦ ':''}${esc(r.Title)} ${r.favorite?'♥':''}<small>${esc(t(r.State||r.Status||r.Date||r.Category||''))}</small></summary>${Object.entries(r).filter(([k,v])=>v!==''&&!['Title','favorite','linux','Files','Checklist'].includes(k)).map(([k,v])=>`<div class="notes"><strong>${t(k)}</strong>　${esc(options[k]?t(v):v)}${k==='Progress'?`<progress value="${+v}" max="100"></progress>`:['GitHub','Address','Resources'].includes(k)&&/^https?:\/\//i.test(v)?` <a href="${esc(v)}" target="_blank" rel="noreferrer">↗</a>`:''}</div>`).join('')}
${contact?btn(t('Copy'),`copyContact(${i})`):''}
${checks.map((s,j)=>`<label><input type="checkbox" ${s.startsWith('[x]')?'checked':''} ${show?'disabled':''} onchange="check(${i},${j})">${esc(s.replace(/^\[x\] */,''))}</label>`).join('')}
${key==='Skills'?d.lists.Skills.map((v,j)=>r['Related skills']?.split(',').some(n=>n.trim()===v.Title)?btn('↳ '+esc(v.Title),`reveal(${j})`):'').join(''):''}
${files.map(media).join('')}${r.linux?linuxLinks()+linux():key==='Projects'&&r.Title==='University Absence Tracker'?'<a class="pill" href="lab/absence.html" target="_blank" rel="noopener">Open tracker ↗</a>':''}
${show?'':`<div class="row">${btn(t('Edit'),`edit(${i})`,'pill')}${btn(r.favorite?'♥':'♡',`change(${i},'fav')`)}${i?btn('↑',`change(${i},-1)`):''}${i<d.lists[key].length-1?btn('↓',`change(${i},1)`):''}${btn(t('Delete'),`change(${i},'del')`)}</div>`}</details>`}
function reveal(i){let el=$('#r'+i);if(!el){render();el=$('#r'+i)}el.open=true;el.scrollIntoView({block:'center'})}
async function copyContact(i){let s=d.lists.Contacts[i].Address;try{await navigator.clipboard.writeText(s);toast(t('Copied'))}catch{prompt(t('Copy'),s)}}
function check(i,j){let r=d.lists[key][i],a=r.Checklist.split('\n').filter(Boolean);a[j]=a[j].startsWith('[x]')?a[j].slice(3):'[x]'+a[j];r.Checklist=a.join('\n');if(a.every(s=>s.startsWith('[x]')))celebrate('Milestone complete!');save()}
function change(i,a){let l=d.lists[key];if(a==='del'){if(!confirm(t('Delete')+'?'))return;l.splice(i,1)}else if(a==='fav')l[i].favorite=!l[i].favorite;else l.splice(i+a,0,l.splice(i,1)[0]);save();render();if(a!=='del')reveal(i+(+a||0))}
function input(k,v=''){
let opt=k==='Status'&&key==='Tasks'?'To do|In progress|Completed':options[k],num={Age:125,Rating:5,Progress:100,Minutes:1440},type=num[k]?'number':['Date','Deadline'].includes(k)?'date':k==='GitHub'?'url':'text'
return `<label>${t(k)}${k==='Checklist'?' · one per line':''}${k==='Related skills'?' · comma-separated titles':''}${opt?`<select name="${k}">${split(opt).map(s=>`<option value="${s}" ${v===s?'selected':''}>${t(s)}</option>`).join('')}</select>`:['Notes','Checklist','Introduction','Education','Steps','Description','Findings','Observations'].includes(k)?`<textarea name="${k}" rows="4">${esc(v)}</textarea>`:`<input name="${k}" type="${type}" ${num[k]?'min="0" step="any" max="'+num[k]+'"':''} ${['Title','Name','Minutes'].includes(k)?'required':''} value="${esc(v)}">`}</label>`}
function form(title,html,submit){
pop(`<h2>${esc(title)}</h2><form>${html}<div class="row"><button class="primary">${t('Save')}</button>${btn(t('Cancel'),'modal.close()')}</div></form>`)
$('form').onsubmit=e=>{e.preventDefault();let v=Object.fromEntries(new FormData(e.target));if(['Title','Name'].some(k=>k in v&&!v[k].trim()))return toast(t('Required'));submit(v);modal.close();save();render();toast(t('Saved'))}
}
function readFile(f){return new Promise((ok,no)=>{let a=new FileReader;a.onload=()=>ok({name:f.name,data:a.result});a.onerror=no;a.readAsDataURL(f)})}
let pending=[]
function preview(){$('#preview').innerHTML=pending.map((f,i)=>(f.data.startsWith('data:image/')?`<img class="sample" src="${esc(f.data)}" alt="">`:'')+esc(f.name)+btn('×',`pending.splice(${i},1);preview()`)).join('')}
function upload(single=false){
let el=$('#upload');preview();el.onchange=async()=>{let b=$('form button.primary');b.disabled=true;try{let a=await Promise.all([...el.files].map(readFile));if(a.some(f=>!/^data:(image\/(png|jpeg|webp|gif)|video\/(mp4|webm)|application\/pdf);base64,/.test(f.data)||single&&!f.data.startsWith('data:image/')))throw Error();pending=single?a:pending.concat(a);preview()}catch{toast('Choose PNG, JPEG, WebP, GIF, MP4, WebM or PDF')}finally{b.disabled=false}}
}
const uploader=`<label>${t('Attachments')}<input type="file" id="upload" multiple accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,application/pdf"></label><div id="preview"></div>`
function edit(i=-1){
let list=d.lists[key],r=list[i]||{Date:privateKeys.includes(key)?date():''};pending=[...(r.Files||[])]
form(t(key),`<small>${privateKeys.includes(key)?t('Private'):t('Public portfolio')}</small>`+['Title','Date',...(fields[key]?split(fields[key]):[]),'Category','Tags','Notes'].map(k=>input(k,r[k])).join('')+uploader,v=>{list[i<0?list.length:i]={...r,...v,Files:pending};if(v.Status==='Completed'||key==='Achievements'||+v.Progress===100)setTimeout(()=>celebrate(t('Look how far we’ve come!')),150)})
upload()
}
function avatar(i){pending=d.avatars[i]?[{data:d.avatars[i],name:'Aya'}]:[];form('Aya',uploader.replace('multiple',''),()=>{if(pending.length)d.avatars[i]=pending[0].data;else delete d.avatars[i]});upload(true)}
function editRoom(){form(t(rooms[page]),input('Description',d.desc[page]),v=>d.desc[page]=v.Description)}
function editProfile(){form(t('Profile'),Object.keys(profile).map(k=>input(k,d.profile[k])).join(''),v=>{if(v.Name!==d.profile.Name&&v.Introduction===d.profile.Introduction)v.Introduction=v.Introduction.replace(d.profile.Name,v.Name);d.profile=v})}
function stats(){
let now=new Date, days=Array.from({length:7},(_,i)=>date(new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i)))
return days.map(day=>d.lists.Sessions.reduce((n,r)=>n+(r.Date===day?+r.Minutes:0),0))}
function badges(){let l=d.lists;return `<p>${[l.Sessions.length&&'First focus',l.Books.some(r=>r.Status==='Completed'||+r.Progress===100)&&'First book',l.Goals.concat(l.Planner).some(r=>r.Status==='Completed')&&'Goal reached',stats().filter(Boolean).length>=3&&'Three study days',d.visited.length>=5&&'Explorer',l.Sessions.length>=10&&'Ten sessions'].filter(Boolean).map(s=>'✦ '+t(s)).join('　')}</p>`}
function study(){
let a=stats(),tasks=d.lists.Planner.filter(r=>r.Status!=='Completed').sort((x,y)=>(x.Deadline||'z').localeCompare(y.Deadline||'z')),timer=d.timer||{},i=timer.i||0
return `<section class="study"><div class="tabs modes">${['Aya','Hermione','Elle','Rory'].map((m,j)=>btn(m,`d.mode=${j};save();render()`,j===d.mode?'active':'')).join('')}${btn(t('Comeback'),'comeback=!comeback;render()',comeback?'active':'')}</div><div class="focus">${lamp()}<img src="assets/study.png" class="${timer.end?'working':''}" alt="Pixel Aya studying"><div><div class="tabs">${['Focus','Short break','Long break'].map((s,j)=>btn(t(s),`resetTime(${j})`,i===j?'active':'')).join('')}</div><input placeholder="${t('Current task')}" aria-label="Current task" value="${esc(d.task)}" oninput="d.task=this.value;save()"><input class="subject" placeholder="${t('Subject')}" value="${esc(d.subject)}" oninput="d.subject=this.value;save()"><div id="clock" dir="ltr"></div><div class="row">${btn(t(timer.end?'Pause':timer.left?'Resume':'Start'),'runTimer()','primary')}${btn(t('Reset'),`resetTime(${i})`)}${btn('⚙','durations()','options',t('Minutes'))}${btn(simple?'↙':'⛶','simple=!simple;render()','',t('Focus'))}</div></div></div>
<div class="stats"><b>${t('Today')} · ${a[6].toFixed(1)} min　 /　${t('Last 7 days')} · ${a.reduce((x,y)=>x+y,0).toFixed(1)} min</b><div>${a.map(n=>`<i title="${n} min" style="height:${3+42*n/Math.max(1,...a)}px"></i>`).join('')}</div>${badges()}</div>${comeback?`<h3>${esc(d.lists.Goals.find(r=>r.Status!=='Completed')?.Title||'Your future self will thank you.')}</h3>${tasks.map(r=>`<p>${esc(r.Deadline)} · ${esc(r.Title)}</p>`).join('')}`:''}</section>`}
function remaining(){let z=d.timer;return z?.end?Math.max(0,z.end-Date.now()):z?.left??d.times[z?.i||0]*60000}
function tickDisplay(){let el=$('#clock'),sec=Math.ceil(remaining()/1000);if(el)el.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
function runTimer(){let z=d.timer??={i:0},ms=remaining();if(z.end){z.left=ms;delete z.end}else{z.duration??=d.times[z.i];z.end=Date.now()+ms}save();render()}
function resetTime(i){if((d.timer?.end||d.timer?.left)&&!confirm(t('Reset')+'?'))return;d.timer={i};save();render()}
function durations(){let labels=['Focus','Short break','Long break'];form(t('Minutes'),labels.map((s,j)=>`<label>${t(s)}<input required name="m${j}" type="number" min="0.05" max="720" step="0.01" value="${d.times[j]}"></label>`).join(''),v=>{d.times=Object.values(v).map(Number)})}
function tick(){tickDisplay();if(d.timer?.end&&remaining()===0){let z=d.timer;if(!z.i)d.lists.Sessions.unshift({Title:d.task||'Focus',Date:date(new Date(z.end)),Subject:d.subject||'General',Minutes:z.duration});d.timer={i:z.i?0:d.lists.Sessions.length%4?1:2};save();if(!show){if(page===9)render();celebrate(t('Session complete'))}}}
setInterval(tick,300)
function present(){show=!show;clearTimeout(toastTimer);$('output').className='';$('output').textContent='';modal.innerHTML='';go(-1)}
function settings(){return `<h3>${t('Profile')}</h3><div class="tabs">${btn(t('Profile'),'editProfile()','pill')+btn('Aya','avatar("hero")','pill')+btn('Pixel Aya '+(d.hide?'＋':'−'),'d.hide=!d.hide;save();render()','pill')+btn(t('Replay intro'),'intro()','pill')+btn(t('Minutes'),'durations()','pill')+btn(t('Presentation'),'present()','pill')}</div><h3>${t('Backup')}</h3><p>${translations['Private data warning'][d.lang-1]||translations['Private data warning'][4]}</p><div class="tabs">${btn(t('Full backup'),'download("AyaVerse-private.json",JSON.stringify(d),"application/json")','primary')}${btn(t('Restore'),'document.querySelector("#restore").click()','pill')}<input hidden type="file" id="restore" accept=".json" onchange="restore(this.files[0])">${btn(t('Portfolio HTML'),'portfolio()','pill')}${btn(t('Reset'),'resetAll()','pill')}</div><p>* Kabyle · Latin / ⵜⴼⵉⵏⴰⵖ · Pending language review. English fallback.</p>`}
function download(name,data,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
async function restore(f){if(!f)return;try{let v=JSON.parse(await f.text()),base=defaults()
if(!v||typeof v!=='object'||!Number.isInteger(v.theme)||!Array.isArray(v.times)||v.times.length!==3||v.times.some(n=>!(n>0&&n<=720))||!Array.isArray(v.desc)||v.desc.some(x=>typeof x!=='string')||v.lang<0||v.lang>4||v.look<0||v.look>=16||v.mode<0||v.mode>3||v.timer&&![0,1,2].includes(v.timer.i))throw Error()
for(let k in base.lists)for(let r of v.lists[k]){
for(let [n,x] of Object.entries(r))if(!['Files','favorite','linux'].includes(n)&&!['number','string'].includes(typeof x))throw Error()
if(r.Checklist&&typeof r.Checklist!=='string'||r['Related skills']&&typeof r['Related skills']!=='string')throw Error()
}
if(v.version!==1||!Array.isArray(v.desc)||v.desc.length!==desc.length||!v.avatars||!Object.keys(profile).every(k=>typeof v.profile[k]==='string'||typeof v.profile[k]==='number')||!['times','visited','found','acc'].every(k=>Array.isArray(v[k])&&v[k].every(Number.isFinite))||!Object.keys(base.lists).every(k=>Array.isArray(v.lists[k])&&v.lists[k].every(r=>typeof r.Title==='string'&&(!r.Files||r.Files.every(f=>/^data:(image\/(png|jpeg|gif|webp)|video\/(mp4|webm)|application\/pdf);base64,/.test(f.data)))))||!Object.values(v.avatars).every(a=>/^data:image\/(png|jpeg|gif|webp);base64,/.test(a))||![v.mode,v.lang,v.look,v.timer?.i??0].every(Number.isInteger))throw Error()
if(confirm(t('Restore')+' · '+t('Replace all current data?'))){d=v;save();go(-1);toast(t('Saved'))}}catch{toast(t('Invalid AyaVerse backup'))}}
function resetAll(){if(confirm(t('Reset')+' · '+t('Delete all saved changes and attachments?'))){d=defaults();d.seen=true;save();go(-1)}}
function portfolio(){
let p=d.profile
let html=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.Name)}</title><style>body{background:#fff9f5;color:#543338;font:18px/1.6 Georgia;max-width:800px;margin:auto;padding:5%}h1,h2{color:#a84664}article{padding:1em;border-bottom:1px solid #eac7ce}img{max-width:100%;max-height:450px}p{white-space:pre-wrap}</style><h1>AyaVerse · ${esc(p.Name)}</h1><i>${esc(p.Subtitle)}</i><p>${esc(p.Introduction)}</p><p>${esc(p.Education)}</p>`
for(let i of [13,0,1,2,3,4,5,6,7,8,10,16]){
html+=`<h2>${t(rooms[i])}</h2><p>${esc(d.desc[i])}</p>`
for(let k of split(tools[i]).filter(k=>!privateKeys.includes(k)))for(let r of d.lists[k])html+=`<article><b>${esc(r.Title)}</b>${['Notes','Date','Status','Technologies','GitHub','Address','State','Badge'].map(x=>r[x]?`<p>${esc(r[x])}</p>`:'').join('')}${(r.Files||[]).filter(f=>f.data.startsWith('data:image/')).map(f=>`<img alt="" src="${esc(f.data)}">`).join('')}</article>`
}
download('AyaVerse-portfolio.html',html,'text/html')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&simple&&!modal.open){simple=false;render()}})
init()

function branchTree(){
let l=d.lists.Skills
let groups=[[0,1,2,7,8],[3,4,5,6],[9,10,11,15],[12,13,14,16,17]]
let ids=groups.map(g=>g.map(i=>l.findIndex(r=>r.Title===defaultsSkills[i])).filter(i=>i>=0))
let rest=l.map((_,i)=>i).filter(i=>!ids.flat().includes(i));ids[3].push(...rest)
return `<section class="tree"><div>${img(15)}</div><svg viewBox="0 0 1000 80" preserveAspectRatio="none" width="100%" height="65" fill="none" stroke="currentColor" stroke-width="2"><path d="M500 0V20Q500 35 480 35H140Q125 35 125 80M500 0V20Q500 35 520 35H860Q875 35 875 80M375 80Q375 35 400 35M625 80Q625 35 600 35"/></svg><div class="branches">${ids.map((g,j)=>`<div>${img([0,1,2,4][j])}${g.map(i=>btn('◇ '+esc(l[i].Title),`reveal(${i})`,'pill')).join('')}</div>`).join('')}</div></section>`
}
function lamp(){return `<svg class="lamp" viewBox="0 0 135 150" aria-hidden="true"><path d="M20 140H115M67 137V52" stroke="#a57051" stroke-width="6" stroke-linecap="round"/><path d="M29 142Q67 119 105 142Z" fill="#c89559"/><path d="M40 18Q67 11 94 18L116 76Q108 86 100 77Q93 86 84 77Q77 86 67 77Q59 86 50 77Q42 86 33 77Q25 86 18 76Z" fill="#edabb5" stroke="#94565c" stroke-width="2"/><path d="M53 18L44 76M82 18L91 76M67 18V76M99 78V102" stroke="#b8777e" fill="none"/><circle cx="99" cy="103" r="4" fill="#b18345"/></svg>`}
function butterfly(){return `<svg class="butterfly" viewBox="0 0 60 52" aria-hidden="true"><path d="M30 31C-9 -24 -4 27 15 29C-1 48 26 55 30 31C34 55 61 48 45 29C64 27 69 -24 30 31Z" fill="#efb0c6" stroke="#a95c76" stroke-width="2"/><path d="M30 40V25L25 15M30 25L35 15" stroke="#864a52" stroke-width="2" fill="none"/></svg>`}
function labApps(){
 const apps=[
 ['se-project','Linux Processes and Threads','Simulate ticket bookings across three agencies.','Simule les réservations de trois agences.','حاكِ حجز التذاكر عبر ثلاث وكالات.'],
 ['absence','University Absence Tracker','Track absences by course, TD and TP.','Suis tes absences en cours, TD et TP.','تابع الغياب في المحاضرات والأعمال الموجهة والتطبيقية.'],
 ['bloom','Bloom','Grow a flower garden by completing daily habits.','Cultive un jardin en suivant tes habitudes.','ازرع حديقة بإكمال عاداتك اليومية.'],
 ['studybud','StudyBud','Find passages in your notes and practise with flashcards.','Retrouve des passages et révise avec des fiches.','ابحث في ملاحظاتك وراجع بالبطاقات.'],
 ['pocket-pals','Pocket Pals','Meet your pets and play football or basketball.','Rencontre tes compagnons et joue au foot ou au basket.','العب كرة القدم أو السلة مع حيواناتك الأليفة.']]
 const lang=[0,1,2][d.lang]??0
 return '<div class="labShelf">'+apps.map(([slug,name,...copy])=>`<a class="labApp" href="lab/${slug}.html" target="_blank" rel="noopener noreferrer">${slug==='se-project'||slug==='absence'?'<span class="labIcon">'+folder(slug==='absence'?0:3)+'</span>':'<img src="lab/'+slug+'.png" alt="">'}<strong>${name}</strong><span>${copy[lang]}</span><b>${['Open','Ouvrir','افتح'][lang]} ↗</b></a>`).join('')+'</div>'+linuxLinks()
}
