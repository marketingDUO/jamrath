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
if($('#load'))$('#load').onclick=()=>{let f=$('iframe');f.src=f.dataset.src;f.hidden=false;$('#load').hidden=true;$('#load').style.display='none';f.scrollIntoView()}
if($('form'))$('form').onsubmit=e=>{
 e.preventDefault();const body=[...new FormData(e.target)].map(([k,v])=>k+': '+v).join('\n')
 location.href='mailto:jamrath@jamrath-dachdecker.de?subject=Projektanfrage&body='+encodeURIComponent(body)
}
