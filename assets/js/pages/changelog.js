import { initializeVersions } from "../components/versions.js?v=20261227-4";
import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261227-4";
initializeDisplayPreferences();
const select=document.querySelector('.select select'),date=document.querySelector('.editions time'),url=new URL(location.href);
select.value=url.searchParams.get('version')||'v5-0-3';
if(!select.value)select.selectedIndex=0;
function show(save){
 const key=select.value;
 document.querySelectorAll('article[data-key]').forEach(el=>{el.hidden=el.dataset.key!==key;if(!el.hidden){date.dateTime=el.dataset.date;date.textContent=el.dataset.date.replaceAll('-','.')}})
 document.querySelector('.editions a').href='../../../downloads/?product=gdb&version=gdb-'+key;
 if(save){url.searchParams.set('version',key);url.hash='';history.replaceState({},'',url)}
}
select.onchange=()=>show(true);show(false);

initializeVersions();
