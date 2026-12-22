const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
function toggle(el,on=el.getAttribute('aria-expanded')!=='true'){el.setAttribute('aria-expanded',on);return on}
$('.menu').onclick=e=>$('nav').classList.toggle('open',toggle(e.currentTarget))
$('.drop button').onclick=e=>toggle(e.currentTarget)
function closeMenus(){toggle($('.menu'),false);toggle($('.drop button'),false);$('nav').classList.remove('open')}
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))closeMenus()})
const dialog=$('dialog')
let slide=0,images=[],current=0
function change(n){
 if(dialog.open){
 current=(current+n+images.length)%images.length
 $('dialog img').src=images[current].src
 $('dialog img').alt=images[current].alt
 }else if($('.scene')){
 slide=(slide+n+3)%3
 $('.scene').src='/media/'+['dachdecker','8164652','8164648'][slide]+'.webp'
 all('.slide i').forEach((el,i)=>el.classList.toggle('on',i===slide))
 }
}
all('.slide button').forEach((b,i)=>b.onclick=()=>change(i?1:-1))
all('.gallery button').forEach(b=>b.onclick=()=>{
 images=[...b.parentNode.querySelectorAll('img')];current=images.indexOf(b.firstChild);dialog.showModal();change(0)
})
all('dialog button').forEach((b,i)=>b.onclick=()=>i?change(i===1?-1:1):dialog.close())
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.onkeydown=e=>{if(e.key==='Escape')closeMenus();if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}
all('.filters button').forEach((b,i)=>b.onclick=()=>{
 all('.filters button').forEach(a=>a.classList.toggle('on',a===b))
 all('.project').forEach((p,j)=>p.hidden=i!==0&&j!==i-1)
 history.replaceState(null,'',location.pathname)
})
function deep(){const el=document.getElementById(location.hash.slice(1));if(el?.tagName==='DETAILS'){el.open=true;el.scrollIntoView()}}
window.onhashchange=deep;deep()
if($('form'))$('form').onsubmit=e=>{
 e.preventDefault();const body=[...new FormData(e.target)].map(([k,v])=>k+': '+v).join('\n')
 location.href='mailto:jamrath@jamrath-dachdecker.de?subject=Projektanfrage&body='+encodeURIComponent(body)
}

// Ausschließlich notwendige Auswahl speichern. Externe Inhalte erst auf Anforderung.
const panel=document.createElement('section')
panel.id='cookiebox'
panel.hidden=true
panel.setAttribute('role','region')
panel.setAttribute('aria-labelledby','cookie-title')
panel.innerHTML=`<h2 id="cookie-title" tabindex="-1">Cookies & externe Inhalte</h2>
<p>Wir speichern Ihre Auswahl für 180 Tage. Mit Ihrer Zustimmung können Sie den VELUX-Konfigurator laden. Erst beim Laden erhält VELUX Ihre IP-Adresse und Browserdaten und kann Cookies setzen. Wir nutzen keine Besucheranalyse. <a href="/datenschutz/">Datenschutz</a> · <a href="/impressum/">Impressum</a></p>
<div id="options" hidden><label><input type="checkbox" checked disabled> Notwendig · Auswahl speichern</label>
<label><input type="checkbox" id="allow-velux"> Optional · VELUX-Dachfensterkonfigurator</label>
<p>Die Einwilligung ist freiwillig und über „Cookie-Einstellungen“ jederzeit widerrufbar.</p></div>
<div class="decisions"><button id="deny">Alle ablehnen</button><button id="accept">Alle akzeptieren</button><button id="adjust" aria-expanded="false" aria-controls="options">Einstellungen</button></div>`
document.body.append(panel)
const prefs=$('#allow-velux'),frame=$('iframe[data-src]'),start=$('#load')
let pending=false,returnTo=null
function choice(){
 const v=document.cookie.split('; ').find(x=>x.startsWith('jamrath_wahl='))
 const m=v?.match(/^jamrath_wahl=v1-([01])-(\d{13})$/)
 return m&&Date.now()-Number(m[2])<15552000000?m[1]==='1':null
}
let allowed=choice()
function expand(open){
 $('#options').hidden=!open
 $('#adjust').textContent=open?'Auswahl speichern':'Einstellungen'
 $('#adjust').setAttribute('aria-expanded',String(open))
}
function show(full,load=false){
 pending=load
 returnTo=document.activeElement
 prefs.checked=allowed===true
 expand(full)
 panel.hidden=false
 if(full)$('#cookie-title').focus({preventScroll:true})
}
function launch(){
 if(!frame||allowed!==true||frame.hasAttribute('src'))return
 frame.src=frame.dataset.src
 frame.hidden=false
 start.textContent='Einwilligung ändern'
 frame.scrollIntoView({block:'start'})
}
function unload(){
 if(!frame)return
 frame.hidden=true
 frame.removeAttribute('src')
 start.textContent='Konfigurator laden'
}
function save(value){
 allowed=value
 document.cookie='jamrath_wahl=v1-'+Number(value)+'-'+Date.now()+'; Max-Age=15552000; Path=/; SameSite=Lax; Secure'
 panel.hidden=true
 if(!value)unload()
 returnTo?.focus({preventScroll:true})
 if(pending&&value)launch()
 pending=false
}
$('#deny').onclick=()=>save(false)
$('#accept').onclick=()=>save(true)
$('#adjust').onclick=()=>$('#options').hidden?expand(true):save(prefs.checked)
all('.choices').forEach(el=>el.onclick=()=>show(true))
if(start)start.onclick=()=>frame.hasAttribute('src')?show(true):allowed===true?launch():show(true,true)
if(allowed===null&&!['/datenschutz/','/impressum/'].includes(location.pathname))show(false)
panel.onkeydown=e=>{if(e.key==='Escape'){panel.hidden=true;pending=false;returnTo?.focus({preventScroll:true})}}
function syncChoice(){
 const v=choice()
 if(v!==true&&frame?.hasAttribute('src'))unload()
 if(v!==allowed){allowed=v;pending=false;panel.hidden=true}
}
window.addEventListener('pageshow',syncChoice)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncChoice()})
