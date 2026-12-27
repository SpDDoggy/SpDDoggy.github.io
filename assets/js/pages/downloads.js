import { initializeVersions } from "../components/versions.js?v=20261227-4";
import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261227-4";
initializeDisplayPreferences();


const q=new URL(location.href),sections=[...document.querySelectorAll('main section')];
function update(section,save){
 const select=section.querySelector('select');
 section.querySelectorAll('article').forEach(a=>{a.hidden=a.id!==select.value;if(a.hidden)a.querySelector('details').open=false});
 if(save){q.searchParams.set("product",section.dataset.product);q.searchParams.set("version",select.value);history.replaceState(null,"",q)}
}
for(const section of sections){
 const sel=section.querySelector('select'),v=q.searchParams.get('version');
 if([...sel.options].some(o=>o.value===v))sel.value=v;
 update(section,false);sel.addEventListener("change",()=>update(section,true));
}
if(matchMedia("(max-width:700px)").matches&&q.searchParams.get('product')==='dem-studio')sections[1].scrollIntoView();

initializeVersions();
