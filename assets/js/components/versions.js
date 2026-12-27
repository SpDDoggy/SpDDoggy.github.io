export function initializeVersions(){
for(const [id,sel] of [...document.querySelectorAll('.select select,.chooser select')].entries()){
 const parent=sel.parentElement, btn=document.createElement('button'), popup=document.createElement('div');
 const label=document.createElement('span');
 btn.type='button';btn.className='version-trigger';btn.setAttribute('role','combobox');btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
 popup.id='versions-'+id;popup.className='versions';popup.setAttribute('role','listbox');popup.hidden=true;
 btn.setAttribute('aria-controls',popup.id);btn.append(label,parent.querySelector('svg'));parent.append(btn);document.body.append(popup);
 let active=sel.selectedIndex,buffer='',timer;
 const choices=Array.from(sel.options,(opt,i)=>{
  const row=document.createElement('div'),number=document.createElement('span'),date=document.createElement('time');
  const source=document.getElementById('release-'+opt.value)||document.getElementById(opt.value);
  const dt=source.dataset.date||source.querySelector('time').dateTime;
  date.dateTime=dt;date.textContent=dt.replaceAll('-','.');number.textContent=opt.text;
  row.id=popup.id+'-'+i;row.setAttribute('role','option');row.append(number,date);
  row.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
  row.onclick=()=>choose(i);popup.append(row);return row
 });
 sel.hidden=true;
 function sync(){
  label.textContent=sel.options[sel.selectedIndex].text;
  const name=sel.getAttribute('aria-label');
  btn.setAttribute('aria-label',name);popup.setAttribute('aria-label',name);
  choices.forEach((r,i)=>{r.firstElementChild.textContent=sel.options[i].text;r.setAttribute('aria-selected',String(i===sel.selectedIndex))})
 }
 function position(){
  const b=btn.getBoundingClientRect(),height=choices.length*(innerWidth>700?36:42)+14,bottom=innerHeight-b.bottom-16,top=b.top-16;
  const above=bottom<Math.min(height,220)&&top>bottom;
  popup.style.maxHeight=Math.min(height,Math.max(above?top:bottom,90))+'px';
  popup.style.left=Math.max(8,Math.min(innerWidth-popup.offsetWidth-8,b.left+b.width/2-popup.offsetWidth/2))+'px';
  popup.style.top=(above?b.top-8-popup.offsetHeight:b.bottom+8)+'px';
 }
 function mark(i){
  active=(i+choices.length)%choices.length;
  choices.forEach((r,n)=>r.classList.toggle('cursor',n===active));
  btn.setAttribute('aria-activedescendant',choices[active].id);
  const r=choices[active],y=r.offsetTop;
  if(y<popup.scrollTop+6)popup.scrollTop=y-6;
  if(y+r.offsetHeight>popup.scrollTop+popup.clientHeight-6)popup.scrollTop=y+r.offsetHeight-popup.clientHeight+6;
 }
 function close(){popup.hidden=true;btn.setAttribute('aria-expanded','false');btn.removeAttribute('aria-activedescendant');buffer=''}
 function open(){popup.hidden=false;btn.setAttribute('aria-expanded','true');position();mark(sel.selectedIndex)}
 function choose(i){sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));close();btn.focus({preventScroll:true})}
 btn.onclick=()=>popup.hidden?open():close();
 btn.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Tab'){close();return}
  if(e.key==='Escape'){if(!popup.hidden){e.preventDefault();close()}return}
  if(!['Enter',' ','ArrowUp','ArrowDown','Home','End'].includes(e.key)&&!/^[vV.0-9]$/.test(e.key))return;
  e.preventDefault();
  if(e.key==='Enter'||e.key===' '){popup.hidden?open():choose(active);return}
  if(popup.hidden)open();
  if(e.key==='Home'||e.key==='End')mark(e.key==='Home'?0:choices.length-1);
  else if(e.key.startsWith('Arrow'))mark(active+(e.key==='ArrowUp'?-1:1));
  else{clearTimeout(timer);buffer+=e.key.toLowerCase();timer=setTimeout(()=>buffer='',750);const n=Array.from(sel.options).findIndex(o=>o.text.toLowerCase().startsWith(buffer));if(n>=0)mark(n)}
 };
 document.addEventListener('pointerdown',e=>{if(!popup.hidden&&!popup.contains(e.target)&&!btn.contains(e.target))close()});
 document.addEventListener('focusin',e=>{if(!popup.hidden&&!popup.contains(e.target)&&e.target!==btn)close()});
 window.addEventListener('resize',()=>{if(!popup.hidden)position()});
 window.addEventListener('scroll',e=>{if(!popup.hidden&&e.target!==popup)close()},true);
 sel.addEventListener('change',sync);document.addEventListener('dvspatial:languagechange',sync);sync()
}
}
