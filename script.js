function toggleDark(){document.body.classList.toggle('dark');}
function changeTheme(name){
 const themes={
  blue:['#0878d1','#f2f7ff'],green:['#008b69','#eafff5'],pink:['#e83e8c','#fff0f7'],
  purple:['#7535bd','#f5edff'],orange:['#ed7900','#fff4e6'],red:['#d60038','#fff0f0'],
  ocean:['#008caa','#e5faff'],forest:['#26733a','#efffed'],gold:['#a77b00','#fff9df'],
  default:['#0878d1','#f2f7ff']
 };
 const t=themes[name]||themes.default;
 document.documentElement.style.setProperty('--primary',t[0]);
 document.documentElement.style.setProperty('--bg',t[1]);
}
function searchCards(){
 const q=(document.getElementById('search')?.value||'').toLowerCase();
 document.querySelectorAll('[data-search]').forEach(el=>{
  el.style.display=el.innerText.toLowerCase().includes(q)?'':'none';
 });
}