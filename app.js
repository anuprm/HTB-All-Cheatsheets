const $ = s => document.querySelector(s);
const paths = {
 moon:'<path d="M20.5 13.1A8.5 8.5 0 0 1 10.9 3.5a8.5 8.5 0 1 0 9.6 9.6Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 link:'<path d="m10 13 4-4m-6 7-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m0 0 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
 sliders:'<path d="M4 6h7m4 0h5M4 18h3m4 0h9M4 12h11m4 0h1"/><circle cx="13" cy="6" r="2"/><circle cx="9" cy="18" r="2"/><circle cx="17" cy="12" r="2"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
 cube:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/>',
 library:'<rect x="3" y="4" width="4" height="16" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><path d="m17 5 3-1 3 15-3 1-3-15Z"/>',
 bookmark:'<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5h14M5 17.5h14"/>',
 ad:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
 network:'<path d="M3 8a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0m-9 4a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r="1"/>',
 monitor:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5m-5 0h10"/>',
 terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
 shield:'<path d="M12 3 3 7v5c0 5 9 9 9 9s9-4 9-9V7l-9-4Z"/><path d="m8 12 3 3 5-6"/>',
 mobile:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/>',
 book:'<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
 'arrow-up-right':'<path d="M6 18 18 6M6 6h12v12"/>',
 'arrow-right':'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 'arrow-left':'<path d="M20 12H4m6-6-6 6 6 6"/>',
 github:'<path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-1.7-.5-2.5 3-.3 6-1.5 6-6A4.7 4.7 0 0 0 19 6.2a4.3 4.3 0 0 0-.1-3.2s-1.2-.4-4 1.5a14 14 0 0 0-7.3 0C4.8 2.6 3.6 3 3.6 3a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 2 9.5c0 4.5 3 5.7 6 6-.5.5-.8 1.2-.8 2.2V22"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 sort:'<path d="M4 5h16M4 12h11m-11 7h6"/>',
 'chevron-down':'<path d="m6 9 6 6 6-6"/>',
 'chevron-left':'<path d="m15 5-7 7 7 7"/>',
 'chevron-right':'<path d="m9 5 7 7-7 7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',
 file:'<path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8l-6-6Z"/><path d="M14 2v6h6M8 13h8m-8 4h5"/>',
 unlock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0m-4 9v3"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 external:'<path d="M14 3h7v7m0-7L10 14m0-11H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
 minimize:'<path d="M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5"/>',
 maximize:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.file}</svg>`;
function hydrate(root = document){root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)})}
hydrate();
const TOPICS = {
 web:{name:'Web security',icon:'globe',color:'#728bb8',tint:'#f0f4fc',border:'#e5eaf5'},
 ad:{name:'Active Directory',icon:'ad',color:'#9a82bc',tint:'#f6f1fb',border:'#ece4f5'},
 network:{name:'Network & Wi-Fi',icon:'network',color:'#689e94',tint:'#edf7f3',border:'#dff0e8'},
 systems:{name:'Operating systems',icon:'monitor',color:'#b89861',tint:'#fbf7ed',border:'#f0e9d9'},
 offensive:{name:'Offensive tooling',icon:'terminal',color:'#b98574',tint:'#fbf1ee',border:'#f4e4de'},
 defense:{name:'Blue team',icon:'shield',color:'#7996a2',tint:'#eff6f9',border:'#e0edf1'},
 mobile:{name:'Mobile security',icon:'mobile',color:'#a18cae',tint:'#f7f2fa',border:'#ece4f2'},
 fundamentals:{name:'Fundamentals',icon:'book',color:'#8c9b63',tint:'#f5f7ed',border:'#e8eddb'}
};
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function load(key, fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const state={items:[],view:'all',topic:'all',source:'all',group:'all',query:'',sort:'recommended',page:1,layout:load('htb-layout','grid'),saved:new Set(load('htb-saved',[])),recent:load('htb-recent',[])};
const featured=['Network_Enumeration_With_Nmap','ocs-information-gathering-nmap','Active_Directory_Enumeration_Attacks','ocs-basics-curl','Sql_Injection_Fundamentals','ocs-resource-directory-tool--resource-directory','Linux_Privilege_Escalation','Using_The_Metasploit_Framework','Web_Requests','Windows_Privilege_Escalation','Cross_Site_Scripting_Xss','Password_Attacks','Getting_Started','Shells_Payloads','Footprinting'];
const SOURCES={htb:{name:'HTB Cheatsheets',short:'HTB',icon:'cube',type:'PDF cheat sheets'},onechecksheet:{name:'OneCheckSheet',short:'OneCheckSheet',icon:'terminal',type:'Markdown references'}};
const PAGE_SIZE=12;
function renderNav(){
 $('#all-count').textContent=state.items.length;
 $('#books-count').textContent=state.items.filter(i=>i.collection==='book').length;
 $('#saved-count').textContent=state.saved.size;
 $('#stat-count').textContent=state.items.length;
 $('#terminal-count').textContent=state.items.length+' references indexed';
 const groups=[...new Set(state.items.filter(i=>i.source==='onechecksheet').map(i=>i.group))].sort((a,b)=>a.localeCompare(b));
 $('#section-filter-control').hidden=state.source!=='onechecksheet';
 $('#section-filter').innerHTML='<option value="all">All sections</option>'+groups.map(group=>`<option value="${esc(group)}">${esc(group)}</option>`).join('');$('#section-filter').value=state.group;
 const sourceItems=state.items.filter(i=>state.source==='all'||i.source===state.source);
 $('#source-selector').innerHTML=`<button class="source-tab ${state.source==='all'?'active':''}" data-source="all" aria-pressed="${state.source==='all'}">${icon('library')}<span>All repositories</span><b>${state.items.length}</b></button>`+Object.entries(SOURCES).map(([key,source])=>`<button class="source-tab ${state.source===key?'active':''}" data-source="${key}" aria-pressed="${state.source===key}">${icon(source.icon)}<span>${source.name}</span><b>${state.items.filter(i=>i.source===key).length}</b></button>`).join('');
 $('#topic-nav').innerHTML=Object.entries(TOPICS).map(([id,t])=>`<button class="nav-item ${state.topic===id?'active':''}" data-topic="${id}">${icon(t.icon)}${t.name}<span class="nav-count">${sourceItems.filter(i=>i.category===id).length}</span></button>`).join('');
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===state.view&&state.topic==='all'));
 $('#filters').innerHTML=`<button class="filter-chip ${state.topic==='all'?'active':''}" data-topic="all" aria-pressed="${state.topic==='all'}">All topics</button>`+Object.entries(TOPICS).map(([id,t])=>`<button class="filter-chip ${state.topic===id?'active':''}" aria-pressed="${state.topic===id}" data-topic="${id}">${t.name}</button>`).join('');
}
function results(){
 let items=state.items.filter(i=>(state.group==='all'||state.source!=='onechecksheet'||i.group===state.group)&&(state.source==='all'||i.source===state.source)&&(state.view!=='books'||i.collection==='book')&&(state.view!=='saved'||state.saved.has(i.id))&&(state.view!=='recent'||state.recent.includes(i.id))&&(state.topic==='all'||i.category===state.topic));
 const words=state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 items=items.filter(i=>words.every(w=>`${i.title} ${TOPICS[i.category].name} ${i.description} ${SOURCES[i.source].name} ${i.group||''} ${i.file||''} ${i.content||''}`.toLowerCase().includes(w)));
 items.sort((a,b)=>{
  if(state.sort==='az')return a.title.localeCompare(b.title);
  if(state.sort==='za')return b.title.localeCompare(a.title);
  if(state.sort==='pages')return (a.minutes??a.pages??999)-(b.minutes??b.pages??999)||a.title.localeCompare(b.title);
  if(state.view==='recent')return state.recent.indexOf(a.id)-state.recent.indexOf(b.id);
  const rank=i=>{const r=featured.indexOf(i.id.replace('_Module_Cheat_Sheet',''));return r<0?999:r};
  return rank(a)-rank(b)||a.title.localeCompare(b.title);
 });return items;
}
function render(){
 renderNav();
 const all=results(),pages=Math.ceil(all.length/PAGE_SIZE);state.page=Math.max(1,Math.min(state.page,pages||1));
 const start=(state.page-1)*PAGE_SIZE;
 const names={all:'The library',books:'The bookshelf',saved:'Bookmarks',recent:'Recently opened'};
 $('#breadcrumb-title').textContent=state.topic!=='all'?TOPICS[state.topic].name:state.source!=='all'?SOURCES[state.source].name:names[state.view];
 $('#collection-title').textContent=state.view==='books'?'Room for a longer read.':state.view==='saved'?'Your knowledge. Kept close.':state.view==='recent'?'Pick up where you left off.':state.topic!=='all'?TOPICS[state.topic].name:'A little reference. A lot of progress.';
 $('#collection-subtitle').textContent=state.view==='books'?'Your PDF books. Chapters, search, and a place that remembers you.':state.view==='saved'?'Your saved references, from both repositories.':state.view==='recent'?'A shortcut back to your latest discoveries.':state.source==='onechecksheet'?'Tool-by-tool references from OneCheckSheet. Search inside commands, too.':state.source==='htb'?'The complete HTB PDF collection, ready for your next lab.':'PDF cheat sheets and Markdown references. One searchable collection.';
 $('#hero').hidden=state.view!=='all';
 $('#results-count').innerHTML=`Showing <strong>${all.length?start+1:0}–${Math.min(start+PAGE_SIZE,all.length)}</strong> of <strong>${all.length}</strong> references${state.query?` for “${esc(state.query)}”`:''}`;
 $('#cards').className=`cards-grid ${state.layout==='list'?'list-mode':''}`;
 $('#cards').innerHTML=all.slice(start,start+PAGE_SIZE).map(i=>{
 const t=TOPICS[i.category],saved=state.saved.has(i.id),md=i.format==='markdown';
 return `<article class="sheet-card" style="--accent:${t.color};--tint:${t.tint};--icon-border:${t.border}"><div class="card-top"><span class="topic-icon">${icon(t.icon)}</span><span class="card-source ${md?'source-ocs':''}">${i.collection==='book'?'Book':SOURCES[i.source].short}</span><button class="bookmark-button ${saved?'saved':''}" data-save="${esc(i.id)}" aria-label="${saved?'Remove bookmark for':'Bookmark'} ${esc(i.title)}" aria-pressed="${saved}">${icon('bookmark')}</button></div><h3 class="card-title"><button class="card-open" data-open="${esc(i.id)}">${esc(i.title)}</button></h3><p class="card-description">${esc(i.description)}</p><span class="card-category">${t.name}</span><div class="card-bottom"><span>${icon(md?'book':'file')}${md?'MD':'PDF'}</span><span>${md?`${i.minutes} min read`:`${i.pages??'—'} ${i.pages===1?'page':'pages'}`}</span><span class="read-link">${readingPositions[i.id]?(md?'Continue reading':`Resume · p. ${readingPositions[i.id].page||1}`):md?'Read reference':i.collection==='book'?'Start reading':'Open sheet'} ${icon('arrow-up-right')}</span></div></article>`
 }).join('');
 const empty=$('#empty-state');empty.hidden=!!all.length;
 if(!all.length){empty.querySelector('h3').textContent=state.view==='books'?'A shelf for your next deep dive.':state.view==='saved'&&!state.query?'Your next favorite is out there.':state.view==='recent'&&!state.query?'A fresh start.':'No references found';empty.querySelector('p').textContent=state.view==='books'?'PDFs added inside book/ or books/ in the HTB repository will appear here after deployment.':state.view==='saved'&&!state.query?'Tap the bookmark icon on a reference to save it here.':state.view==='recent'&&!state.query?'Open a reference and it will appear here.':'Try another search or explore a different topic.'}
 $('#pagination').hidden=!all.length;
 const nums=[...new Set([1,state.page-1,state.page,state.page+1,pages])].filter(n=>n>=1&&n<=pages).sort((a,b)=>a-b);
 let last=0;
 $('#pagination').innerHTML=`<span>A little more knowledge, one page at a time.</span><div class="page-buttons"><button data-page="${state.page-1}" ${state.page===1?'disabled':''} aria-label="Previous results page">${icon('chevron-left')}</button>${nums.map(n=>{const gap=last&&n-last>1?'<span class="page-ellipsis">…</span>':'';last=n;return `${gap}<button data-page="${n}" class="${state.page===n?'active':''}" ${state.page===n?'aria-current="page"':''} aria-label="Results page ${n}">${n}</button>`}).join('')}<button data-page="${state.page+1}" ${state.page===pages?'disabled':''} aria-label="Next results page">${icon('chevron-right')}</button></div>`;
 ['grid','list'].forEach(v=>{$(`#${v}-view`).classList.toggle('active',state.layout===v);$(`#${v}-view`).setAttribute('aria-pressed',state.layout===v)})
}
let toastTimer;
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2200)}
function toggleSave(id){const item=state.items.find(i=>i.id===id);if(!item)return;cancelPdfPinch();state.saved.has(id)?state.saved.delete(id):state.saved.add(id);save('htb-saved',[...state.saved]);render();updateReaderBookmark();($('#reader').open?readerFeedback:toast)(state.saved.has(id)?'Added to your bookmarks':'Removed from bookmarks')}
function closeMenu(){$('#sidebar').classList.remove('open');$('#mobile-shade').classList.remove('open');$('#menu-button').setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
 const source=e.target.closest('[data-source]'),toc=e.target.closest('[data-toc]');
 if(source){state.source=source.dataset.source;state.group='all';if(state.view==='books'&&state.source==='onechecksheet')state.view='all';state.page=1;render()}
 if(toc){e.preventDefault();document.getElementById(toc.dataset.toc)?.scrollIntoView({behavior:'smooth',block:'start'});$('#markdown-toc').classList.remove('open');$('#toc-toggle').setAttribute('aria-expanded','false')}
 const topic=e.target.closest('[data-topic]'),view=e.target.closest('[data-view]'),bookmark=e.target.closest('[data-save]'),open=e.target.closest('[data-open]'),page=e.target.closest('[data-page]');
 if(topic){state.topic=topic.dataset.topic;state.page=1;render();closeMenu()}
 if(view){state.group='all';state.view=view.dataset.view;if(state.view==='books')state.source='htb';state.topic='all';state.page=1;state.query='';$('#search').value='';render();closeMenu()}
 if(bookmark)toggleSave(bookmark.dataset.save);
 if(open)openReader(open.dataset.open);
 if(page&&!page.disabled){state.page=Number(page.dataset.page);render();$('.library-section').scrollIntoView({behavior:'smooth',block:'start'})}
});
$('#search').addEventListener('input',e=>{state.query=e.target.value;state.page=1;render()});
$('#section-filter').addEventListener('change',e=>{state.group=e.target.value;state.page=1;render()});
$('#sort').addEventListener('change',e=>{state.sort=e.target.value;state.page=1;render()});
$('#reset').addEventListener('click',()=>{state.query='';state.topic='all';state.view='all';state.source='all';state.group='all';state.page=1;$('#search').value='';render()});
['grid','list'].forEach(v=>$(`#${v}-view`).addEventListener('click',()=>{state.layout=v;save('htb-layout',v);render()}));
$('#menu-button').addEventListener('click',()=>{const open=$('#sidebar').classList.toggle('open');$('#mobile-shade').classList.toggle('open',open);$('#menu-button').setAttribute('aria-expanded',open)});
$('#mobile-shade').addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!$('#reader').open){e.preventDefault();$('#search').focus()}if(e.key==='Escape')closeMenu()});
let pdfjsPromise,pdfEnginePromise;
function getPdfjs(){if(!pdfjsPromise)pdfjsPromise=import('./assets/vendor/pdf.mjs').then(lib=>{lib.GlobalWorkerOptions.workerSrc=new URL('./assets/vendor/pdf.worker.mjs',import.meta.url).href;return lib}).catch(error=>{pdfjsPromise=null;throw error});return pdfjsPromise}
// One reusable worker per tab, rather than downloading/starting one on every open.
function getPdfEngine(){if(!pdfEnginePromise)pdfEnginePromise=getPdfjs().then(async lib=>{const worker=new lib.PDFWorker({name:'cheatsheet-reader'});await worker.promise;return{lib,worker}}).catch(error=>{pdfEnginePromise=null;throw error});return pdfEnginePromise}
const pdfByteCache=new Map(),PDF_CACHE_LIMIT=16*1024*1024,PDF_CACHE_FILES=4;let pdfCacheBytes=0;
function cachedPdfBytes(url){const bytes=pdfByteCache.get(url);if(!bytes)return null;pdfByteCache.delete(url);pdfByteCache.set(url,bytes);return bytes.slice()}
function rememberPdfBytes(url,doc,task,size){
 if(pdfByteCache.has(url)||size>PDF_CACHE_LIMIT/2)return;
 // Wait for the normal download to finish; never force a full book download to cache it.
 doc.getDownloadInfo().then(async()=>{if(task.destroyed)return;const bytes=await doc.getData();if(task.destroyed||bytes.byteLength>PDF_CACHE_LIMIT/2)return;
  if(pdfByteCache.has(url)){pdfCacheBytes-=pdfByteCache.get(url).byteLength;pdfByteCache.delete(url)}
  while(pdfByteCache.size&&(pdfCacheBytes+bytes.byteLength>PDF_CACHE_LIMIT||pdfByteCache.size>=PDF_CACHE_FILES)){const oldest=pdfByteCache.keys().next().value;pdfCacheBytes-=pdfByteCache.get(oldest).byteLength;pdfByteCache.delete(oldest)}
  pdfByteCache.set(url,bytes);pdfCacheBytes+=bytes.byteLength;
 }).catch(()=>{/* Switching or closing a document can cancel background cache work. */});
}
function warmPdfEngine(){const connection=navigator.connection;if(connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType))return;if(document.visibilityState!=='hidden')getPdfEngine().catch(()=>{})}
function schedulePdfWarmup(){if('requestIdleCallback'in window)requestIdleCallback(warmPdfEngine,{timeout:2000});else setTimeout(warmPdfEngine,700)}
for(const event of ['pointerover','pointerdown','focusin'])$('#cards').addEventListener(event,e=>{const button=e.target.closest('[data-open]');if(button&&state.items.some(item=>item.id===button.dataset.open&&item.format!=='markdown'))warmPdfEngine()},{passive:true});
let pdfPageInputEditing=false;
let currentItem=null,pdf=null,pdfLoadingTask=null,pdfPage=1,zoom=1,renderToken=0,documentToken=0,renderTask=null,textTask=null;
function updateReaderBookmark(){if(!currentItem)return;const saved=state.saved.has(currentItem.id);$('#reader-bookmark').setAttribute('aria-pressed',saved);$('#reader-bookmark').setAttribute('aria-label',saved?'Remove bookmark':'Bookmark reference')}
function syncPdfHash(){if(currentItem)history.replaceState(null,'',`#sheet=${encodeURIComponent(currentItem.id)}${currentItem.format==='markdown'?'':`&page=${pdfPage}`}`)}
async function openReader(id,startPage=null,resumeRatio=null){
 const item=state.items.find(i=>i.id===id);if(!item)return;cancelPdfPinch();
 if(!$('#reader').open&&currentItem)cleanupReader();
 saveReadingPosition();stopPdfNavigation();
 const remembered=readingPositions[id];
 startPage=Number.isFinite(startPage)&&startPage>0?Math.floor(startPage):(remembered?.page||1);
 currentResumeRatio=resumeRatio!==null?resumeRatio:(remembered?.ratio||0);restoringReading=true;
 const token=++documentToken;
 ++renderToken;renderTask?.cancel();textTask?.cancel();if(pdfLoadingTask){try{await pdfLoadingTask.destroy()}catch{}}if(token!==documentToken)return;
 pdfPageInputEditing=false;pdf=null;pdfLoadingTask=null;currentItem=item;pdfPage=startPage;zoom=1;
 const md=item.format==='markdown';
 $('#pdf-workspace').classList.toggle('nav-closed',innerWidth<900);$('#pdf-nav-toggle').setAttribute('aria-expanded',innerWidth>=900);
 $('#reader').classList.toggle('markdown-mode',md);$('#bottom-page-controls').hidden=md;$('#reader').querySelector('.reader-bottom').classList.toggle('is-pdf',!md);$('#pdf-multi').hidden=true;$('#pdf-workspace').hidden=md;$('#page-slider').hidden=md;$('#reader-settings').hidden=true;$('#reader-settings-button').setAttribute('aria-expanded','false');applyReaderPreferences();
 $('#reading-position-label').textContent='Opening your reference…';$('#reading-progress-fill').style.width='0%';$('#pdf-tools').hidden=md;$('#reader-body').hidden=md;$('#markdown-tools').hidden=!md;$('#markdown-workspace').hidden=!md;
 $('#markdown-toc').classList.remove('open');$('#toc-toggle').setAttribute('aria-expanded','false');
 $('#reader-external').setAttribute('aria-label',md?'View on GitHub':'Open original PDF');
 state.recent=[id,...state.recent.filter(r=>r!==id)].slice(0,30);save('htb-recent',state.recent);render();
 $('#reader-title').textContent=item.title;$('#reader-category').textContent=`${SOURCES[item.source].name} / ${md?item.group:TOPICS[item.category].name}`;
 const url=new URL(item.file.split('/').map(encodeURIComponent).join('/'),document.baseURI).href;
 $('#reader-external').href=md?item.sourceUrl:url;
 $('#pdf-canvas').dataset.renderedPage='';$('#pdf-canvas').dataset.renderedItem='';$('#page-total').textContent='—';$('#page-input').value=1;$('#reader-status').textContent='Loading your cheat sheet…';$('#reader-status').hidden=false;$('#pdf-page').style.display='none';updateReaderBookmark();
 if(!$('#reader').open)$('#reader').showModal();document.body.style.overflow='hidden';syncPdfHash();
 if(md){try{await renderMarkdown(item,token)}catch(error){if(token!==documentToken)return;console.error(error);$('#markdown-content').innerHTML='<p>Could not load this reference. Use the original source link above.</p>'}return}
 try{const {lib,worker}=await getPdfEngine();if(token!==documentToken)return;const data=cachedPdfBytes(url);pdfLoadingTask=lib.getDocument({...(data?{data}:{url}),worker,isEvalSupported:false});const task=pdfLoadingTask;task.onProgress=({loaded,total})=>{if(token===documentToken&&!pdf&&total>0)$('#reader-status').textContent=`Loading your cheat sheet… ${Math.min(100,Math.round(loaded/total*100))}%`};const doc=await task.promise;if(token!==documentToken){await doc.destroy();return}pdf=doc;pdfPage=Math.max(1,Math.min(startPage,pdf.numPages));$('#page-total').textContent=pdf.numPages;$('#page-input').max=pdf.numPages;$('#page-slider').max=pdf.numPages;renderPageBookmarks();restoringReading=false;await drawPage();if(token===documentToken){rememberPdfBytes(url,doc,task,item.size||0);const prepare=()=>{if(token===documentToken&&$('#reader').open)setupPdfNavigation(doc,token)};if('requestIdleCallback'in window)requestIdleCallback(prepare,{timeout:700});else setTimeout(prepare,0)}}
 catch(err){if(token!==documentToken||!$('#reader').open)return;console.error(err);$('#reader-status').innerHTML='This PDF could not be loaded. <a href="'+esc(url)+'" target="_blank" rel="noopener">Open the original PDF instead ↗</a>';$('#reader-status').hidden=false;$('#pdf-page').style.display='none'}
}
async function drawPage(){
 if(!pdf||!$('#reader').open||currentItem?.format==='markdown')return;
 const token=++renderToken;const previousRender=renderTask;renderTask?.cancel();textTask?.cancel();
 if(previousRender){try{await previousRender.promise}catch{}}if(token!==renderToken)return;
 updatePdfControls();
 if(pdfView!=='single'){await drawMultiPage();return}
 stopMultiView();$('#pdf-multi').hidden=true;$('#pdf-page').hidden=false;$('#reader-body').classList.remove('is-continuous','is-spread');
 try{
 const page=await pdf.getPage(pdfPage);if(token!==renderToken)return;
 const body=$('#reader-body');const base=page.getViewport({scale:1});const fit=pdfFitScale(base);const viewport=page.getViewport({scale:fit*zoom});
 const canvas=$('#pdf-canvas'),wrap=$('#pdf-page'),layer=$('#text-layer');const dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(12e6/(viewport.width*viewport.height)));
 canvas.width=Math.floor(viewport.width*dpr);canvas.height=Math.floor(viewport.height*dpr);canvas.style.width=viewport.width+'px';canvas.style.height=viewport.height+'px';wrap.style.width=viewport.width+'px';wrap.style.height=viewport.height+'px';wrap.style.setProperty('--scale-factor',viewport.scale);layer.innerHTML='';
 $('#reader-status').hidden=true;wrap.style.display='block';
 renderTask=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:dpr!==1?[dpr,0,0,dpr,0,0]:null});await renderTask.promise;if(token!==renderToken)return;
 const lib=await getPdfjs();const textContent=await page.getTextContent();if(token!==renderToken)return;textTask=new lib.TextLayer({textContentSource:textContent,container:layer,viewport});await textTask.render();if(token===renderToken){canvas.dataset.renderedPage=String(pdfPage);canvas.dataset.renderedItem=currentItem.id;highlightPdfMatches()}
 }catch(err){if(err.name==='RenderingCancelledException'||err.name==='AbortException'||token!==renderToken)return;console.error(err);$('#reader-status').textContent='Could not render this page. Use the open original button above.';$('#reader-status').hidden=false}
}
function closeReader(){if($('#reader').open){leaveFullscreen();clearTimeout(positionTimer);saveReadingPosition();restoringReading=true;history.replaceState(null,'',location.pathname+location.search);$('#reader').close();cleanupReader()}}
$('#close-reader').addEventListener('click',closeReader);
$('#reader').addEventListener('click',e=>{if(e.target===$('#reader')){const r=$('#reader').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeReader()}});
$('#reader').addEventListener('cancel',e=>{if(fallbackFullscreen){e.preventDefault();fallbackFullscreen=false;updateFullscreenControl();return}clearTimeout(positionTimer);saveReadingPosition();restoringReading=true});
function cleanupReader(){cancelPdfPinch();leaveFullscreen();clearTimeout(positionTimer);restoringReading=true;stopPdfNavigation();$('#reader-settings').hidden=true;++documentToken;++renderToken;renderTask?.cancel();textTask?.cancel();document.body.style.overflow='';history.replaceState(null,'',location.pathname+location.search);currentItem=null;pdf=null;tocObserver?.disconnect();pdfLoadingTask?.destroy().catch(()=>{});pdfLoadingTask=null;render()}
$('#reader').addEventListener('close',()=>{if(!$('#reader').open&&currentItem)cleanupReader()});
$('#reader-bookmark').addEventListener('click',()=>{if(currentItem)toggleSave(currentItem.id)});
function changePage(delta){if(!pdf)return;goToPdfPage(pdfPage+delta*(pdfView==='spread'?2:1))}
$('#prev-page').addEventListener('click',()=>changePage(-1));$('#next-page').addEventListener('click',()=>changePage(1));
$('#page-input').addEventListener('input',()=>pdfPageInputEditing=true);
$('#page-input').addEventListener('change',e=>goToPdfPage(parseInt(e.target.value)||1));
$('#page-input').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();goToPdfPage(parseInt(e.target.value)||1)}});
$('#zoom-in').addEventListener('click',()=>{zoom=Math.min(4,zoom+.25);drawPage()});$('#zoom-out').addEventListener('click',()=>{zoom=Math.max(.5,zoom-.25);drawPage()});$('#fit-page').addEventListener('click',()=>setPdfFit('page'));$('#fit-width').addEventListener('click',()=>setPdfFit('width'));
document.addEventListener('keydown',e=>{if($('#reader').open&&currentItem?.format!=='markdown'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){if(e.key==='ArrowRight'){e.preventDefault();changePage(1)}if(e.key==='ArrowLeft'){e.preventDefault();changePage(-1)}}});
let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if($('#reader').open)drawPage()},200)});
let markdownModules,tocObserver=null,findMatches=[],findIndex=-1;
async function getMarkdownModules(){
 if(!markdownModules)markdownModules=Promise.all([import('./assets/vendor/marked.mjs'),import('./assets/vendor/purify.mjs')]);
 return markdownModules;
}
function headingSlug(text){return text.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu,'').replace(/ /g,'-')}
async function renderMarkdown(item,token){
 const container=$('#markdown-content');container.innerHTML='<p class="markdown-loading">Opening your reference…</p>';
 $('#toc-links').innerHTML='';$('#markdown-scroll').scrollTop=0;$('#markdown-find').value='';$('#find-count').textContent='';findMatches=[];findIndex=-1;tocObserver?.disconnect();
 const [{marked},{default:purify}]=await getMarkdownModules();if(token!==documentToken)return;
 const html=marked.parse(item.content,{gfm:true,breaks:false});
 const template=document.createElement('template');template.innerHTML=purify.sanitize(html,{FORBID_TAGS:['style','link','script','iframe','form','input','button','svg','math','object','embed','video','audio'],FORBID_ATTR:['style','srcset'],SANITIZE_NAMED_PROPS:true});
 // Rewrite images while the parsed document is still inert, before anything can load.
 template.content.querySelectorAll('img').forEach(img=>{const a=document.createElement('a');a.textContent='View image: '+(img.alt||'reference image');a.setAttribute('href',img.getAttribute('src')||'');img.replaceWith(a)});
 container.replaceChildren(template.content);
 $('#markdown-meta').textContent=`${item.minutes} min read · ${item.codeBlocks} code ${item.codeBlocks===1?'block':'blocks'}`;
 $('#markdown-byline').textContent=`ONECHECKSHEET / ${item.group.toUpperCase()}`;
 $('#markdown-source-link').href=item.sourceUrl;
 const headings=[...container.querySelectorAll('h1,h2,h3,h4,h5,h6')];
 const levels=[...new Set(headings.map(h=>+h.tagName[1]))].sort((a,b)=>a-b),slugs=new Map(),toc=[];
 headings.forEach((heading,index)=>{
  const depth=levels.indexOf(+heading.tagName[1])+1;
  const node=document.createElement('h'+Math.min(depth,6));while(heading.firstChild)node.append(heading.firstChild);
  const slug=headingSlug(node.textContent),count=slugs.get(slug)||0;slugs.set(slug,count+1);
  node.id='md-'+slug+(count?'-'+count:'');heading.replaceWith(node);
  toc.push({id:node.id,title:node.textContent,depth,anchor:slug+(count?'-'+count:'')});
 });
 $('#toc-links').innerHTML=toc.map(h=>`<button data-toc="${esc(h.id)}" class="toc-link ${h.depth>1?'toc-child':''}" title="${esc(h.title)}">${esc(h.title)}</button>`).join('')||'<p class="toc-empty">No additional sections</p>';
 function originalLink(href){try{const url=new URL(href,'https://github.com/anuprm/OneCheckSheet/blob/main/'+(item.file.endsWith('Extra.md')?'Extra.md':'README.md'));return ['https:','http:','mailto:'].includes(url.protocol)?url.href:null}catch{return null}}
 container.querySelectorAll('a').forEach(a=>{
  const href=a.getAttribute('href')||'';
  if(href.startsWith('#')){
   let target;try{target=decodeURIComponent(href.slice(1))}catch{target=href.slice(1)}
   const local=toc.find(h=>h.anchor===target);
   if(local){a.href='#'+local.id;a.dataset.toc=local.id;return}
   const sheet=state.items.find(i=>i.source==='onechecksheet'&&i.sourceUrl?.endsWith('#'+target));
   if(sheet){a.href='#sheet='+encodeURIComponent(sheet.id);a.dataset.open=sheet.id;a.addEventListener('click',e=>e.preventDefault());return}
  }
  const url=originalLink(href);if(url)a.href=url;else a.removeAttribute('href');a.target='_blank';a.rel='noopener noreferrer';
 });
 // Images in upstream notes become explicit links; no third-party content is loaded in the reader.
 container.querySelectorAll('img').forEach(img=>{const url=originalLink(img.getAttribute('src')||'');const a=document.createElement('a');a.textContent='View image: '+(img.alt||'reference image');if(url)a.href=url;a.target='_blank';a.rel='noopener noreferrer';img.replaceWith(a)});
 container.querySelectorAll('pre').forEach(pre=>{
  const code=pre.querySelector('code');if(!code)return;
  const lang=[...code.classList].find(c=>c.startsWith('language-'))?.slice(9)||'text';
  const wrapper=document.createElement('div');wrapper.className='code-block';
  const toolbar=document.createElement('div');toolbar.className='code-toolbar';
  const label=document.createElement('span');label.textContent=lang;
  const button=document.createElement('button');button.type='button';button.className='copy-code';button.textContent='Copy';button.setAttribute('aria-label','Copy code block');
  button.addEventListener('click',async()=>{
   const text=code.textContent;
   try{
    let copied=false;if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(text);copied=true}catch{}}
    if(!copied){const area=document.createElement('textarea');area.value=text;area.style.cssText='position:fixed;opacity:0;pointer-events:none';$('#reader').append(area);area.select();const ok=document.execCommand('copy');area.remove();if(!ok)throw Error('Copy not allowed')}
    button.textContent='Copied!';button.classList.add('copied');setTimeout(()=>{button.textContent='Copy';button.classList.remove('copied')},1800);
   }catch{button.textContent='Select & copy';const range=document.createRange();range.selectNodeContents(code);const selection=getSelection();selection.removeAllRanges();selection.addRange(range)}
  });
  toolbar.append(label,button);pre.replaceWith(wrapper);wrapper.append(toolbar,pre);
 });
 container.querySelectorAll('table').forEach(table=>{const wrap=document.createElement('div');wrap.className='markdown-table';table.replaceWith(wrap);wrap.append(table)});
 tocObserver=new IntersectionObserver(entries=>{const first=entries.find(e=>e.isIntersecting);if(first){$('#toc-links').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.toc===first.target.id))}},{root:$('#markdown-scroll'),rootMargin:'0px 0px -70% 0px',threshold:0});
 container.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(h=>tocObserver.observe(h));
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));if(token!==documentToken)return;const scroll=$('#markdown-scroll');scroll.scrollTop=currentResumeRatio*Math.max(0,scroll.scrollHeight-scroll.clientHeight);restoringReading=false;updateReadingProgress();
}
function findInMarkdown(){
 const container=$('#markdown-content'),query=$('#markdown-find').value.trim();
 container.querySelectorAll('mark.find-match').forEach(mark=>mark.replaceWith(document.createTextNode(mark.textContent)));container.normalize();findMatches=[];findIndex=-1;
 if(query){
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.code-toolbar')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  const lower=query.toLowerCase();
  nodes.forEach(node=>{const value=node.nodeValue,haystack=value.toLowerCase();let index=haystack.indexOf(lower);if(index<0)return;const fragment=document.createDocumentFragment();let from=0;while(index>=0){fragment.append(document.createTextNode(value.slice(from,index)));const mark=document.createElement('mark');mark.className='find-match';mark.textContent=value.slice(index,index+query.length);fragment.append(mark);findMatches.push(mark);from=index+query.length;index=haystack.indexOf(lower,from)}fragment.append(document.createTextNode(value.slice(from)));node.replaceWith(fragment)});
 }
 if(findMatches.length)stepFind(1);else $('#find-count').textContent=query?'0 matches':'';
}
function stepFind(direction){if(!findMatches.length)return;findMatches[findIndex]?.classList.remove('current');findIndex=(findIndex+direction+findMatches.length)%findMatches.length;const mark=findMatches[findIndex];mark.classList.add('current');mark.scrollIntoView({behavior:'smooth',block:'center',inline:'center'});$('#find-count').textContent=`${findIndex+1}/${findMatches.length}`}
$('#markdown-find').addEventListener('input',findInMarkdown);
$('#markdown-find').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();stepFind(e.shiftKey?-1:1)}});
$('#find-prev').addEventListener('click',()=>stepFind(-1));$('#find-next').addEventListener('click',()=>stepFind(1));
$('#toc-toggle').addEventListener('click',()=>{const open=$('#markdown-toc').classList.toggle('open');$('#toc-toggle').setAttribute('aria-expanded',open)});

// Reading comfort, saved position, and book-sized PDF navigation.
const readingPositions=load('htb-reading-positions',{});
const readerPreferences={theme:'site',textSize:17,wrap:false,...load('htb-reader-preferences',{})};
if(!readerPreferences.siteThemeVersion){readerPreferences.theme='site';readerPreferences.siteThemeVersion=1}
let restoringReading=true,currentResumeRatio=0,positionTimer,feedbackTimer;
function readerFeedback(message){$('#reader-feedback').textContent=message;$('#reader-feedback').classList.add('visible');clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>$('#reader-feedback').classList.remove('visible'),2200)}
function applyReaderPreferences(){
 const reader=$('#reader');const inheritedTheme=document.documentElement.dataset.theme==='dark'?'night':'light';const theme=readerPreferences.theme==='site'?inheritedTheme:['light','paper','night'].includes(readerPreferences.theme)?readerPreferences.theme:inheritedTheme;
 reader.dataset.theme=theme;reader.style.setProperty('--reading-size',Math.max(14,Math.min(23,readerPreferences.textSize))+'px');reader.classList.toggle('wrap-code',!!readerPreferences.wrap);
 $('#text-size-label').textContent=readerPreferences.textSize;$('#wrap-code').checked=!!readerPreferences.wrap;
 document.querySelectorAll('.theme-picker [data-theme]').forEach(b=>{b.classList.toggle('active',b.dataset.theme===readerPreferences.theme);b.setAttribute('aria-pressed',b.dataset.theme===readerPreferences.theme)});
 save('htb-reader-preferences',readerPreferences);
}
function readingRatio(){const el=$('#markdown-scroll');return el.scrollHeight>el.clientHeight?Math.max(0,Math.min(1,el.scrollTop/(el.scrollHeight-el.clientHeight))):0}
function updateReadingProgress(){
 if(!currentItem||restoringReading)return;
 const md=currentItem.format==='markdown';if(!md&&!pdf)return;
 const ratio=md?readingRatio():pdfPage/pdf.numPages;
 $('#reading-progress-fill').style.width=Math.round(ratio*100)+'%';
 const fitsOnPage=md&&$('#markdown-scroll').scrollHeight<=$('#markdown-scroll').clientHeight+2;
 if(fitsOnPage)$('#reading-progress-fill').style.width='100%';
 $('#reading-position-label').textContent=md?(fitsOnPage?'All on one page · Your place is saved':`${Math.round(ratio*100)}% read · Position saved on this device`):`Page ${pdfPage} of ${pdf.numPages} · Your place is saved`;
 if(!md)$('#page-slider').value=pdfPage;
 saveReadingPosition();
}
function saveReadingPosition(){
 if(!currentItem||restoringReading)return;
 const md=currentItem.format==='markdown';if(!md&&!pdf)return;
 readingPositions[currentItem.id]={page:md?null:pdfPage,ratio:md?readingRatio():pdfPage/pdf.numPages,updated:Date.now()};
 const ids=Object.keys(readingPositions).sort((a,b)=>(readingPositions[b].updated||0)-(readingPositions[a].updated||0));ids.slice(200).forEach(id=>delete readingPositions[id]);save('htb-reading-positions',readingPositions);
}
$('#markdown-scroll').addEventListener('scroll',()=>{clearTimeout(positionTimer);positionTimer=setTimeout(updateReadingProgress,140)},{passive:true});
$('#page-slider').addEventListener('input',e=>{if(pdf)$('#reading-position-label').textContent=`Jump to page ${e.target.value} of ${pdf.numPages}`});
$('#page-slider').addEventListener('change',e=>goToPdfPage(Number(e.target.value)));
function setReadingPreferencesOpen(open){$('#reader-settings').hidden=!open;$('#reader-settings-button').setAttribute('aria-expanded',String(open))}
$('#reader-settings-button').addEventListener('click',()=>setReadingPreferencesOpen($('#reader-settings').hidden));
$('#close-settings').addEventListener('click',()=>setReadingPreferencesOpen(false));
function dismissReadingPreferences(e){if($('#reader-settings').hidden)return;const path=e.composedPath();if(!path.includes($('#reader-settings'))&&!path.includes($('#reader-settings-button')))setReadingPreferencesOpen(false)}
document.addEventListener('pointerdown',dismissReadingPreferences,true);
document.addEventListener('click',dismissReadingPreferences,true);
document.querySelectorAll('.theme-picker [data-theme]').forEach(button=>button.addEventListener('click',()=>{readerPreferences.theme=button.dataset.theme;applyReaderPreferences()}));
function resizeReadingText(delta){const ratio=readingRatio();readerPreferences.textSize=Math.max(14,Math.min(23,readerPreferences.textSize+delta));applyReaderPreferences();const el=$('#markdown-scroll');el.scrollTop=ratio*Math.max(0,el.scrollHeight-el.clientHeight)}
$('#text-smaller').addEventListener('click',()=>resizeReadingText(-1));$('#text-larger').addEventListener('click',()=>resizeReadingText(1));
$('#wrap-code').addEventListener('change',e=>{readerPreferences.wrap=e.target.checked;applyReaderPreferences()});
$('#start-over').addEventListener('click',()=>{if(currentItem?.format==='markdown'){$('#markdown-scroll').scrollTop=0;updateReadingProgress()}else goToPdfPage(1);readerFeedback('Back to the beginning')});
$('#reader-focus').addEventListener('click',toggleReaderFullscreen);
async function copyReadingLink(){
 syncPdfHash();const url=new URL(location.href);if(currentItem?.format==='markdown')url.hash='sheet='+encodeURIComponent(currentItem.id)+'&pos='+readingRatio().toFixed(4);
 try{let copied=false;if(navigator.clipboard&&isSecureContext){try{await navigator.clipboard.writeText(url.href);copied=true}catch{}}if(!copied){const area=document.createElement('textarea');area.value=url.href;area.style.cssText='position:fixed;opacity:0';$('#reader').append(area);area.select();const ok=document.execCommand('copy');area.remove();if(!ok)throw Error('copy unavailable')}readerFeedback('Reading link copied — your position is included')}catch{readerFeedback('Copy the page address from your browser')}
}
$('#reader-share').addEventListener('click',copyReadingLink);
// Native dialog Escape remains a quick exit; these shortcuts work even when a button has focus.
$('#reader').addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){e.preventDefault();if(currentItem?.format==='markdown')$('#markdown-find').focus();else{setPdfNavigation(true);setPdfTab('search');$('#pdf-find').focus()}}
 if(e.key==='Escape'&&!$('#reader-settings').hidden){e.preventDefault();e.stopPropagation();$('#close-settings').click()}
});
let thumbnailObserver=null,thumbnailQueue=[],thumbnailBusy=false,thumbnailTasks=new Set(),pdfOutline=[],pdfSearchGeneration=0,pdfSearchTimer,pdfSearchQuery='',pdfTextCache=new Map();
function stopPdfNavigation(){
 stopMultiView();
 ++pdfSearchGeneration;clearTimeout(pdfSearchTimer);thumbnailObserver?.disconnect();thumbnailObserver=null;thumbnailQueue=[];thumbnailTasks.forEach(task=>task.cancel());thumbnailTasks.clear();pdfOutline=[];pdfTextCache.clear();pdfSearchQuery='';$('#pdf-find').value='';$('#pdf-search-results').innerHTML='';$('#pdf-search-status').textContent='Search across all pages. Text-based PDFs only.';
}
function setPdfNavigation(open){$('#pdf-workspace').classList.toggle('nav-closed',!open);$('#pdf-nav-toggle').setAttribute('aria-expanded',open);if(pdf)requestAnimationFrame(()=>drawPage())}
$('#pdf-nav-toggle').addEventListener('click',()=>setPdfNavigation($('#pdf-workspace').classList.contains('nav-closed')));
$('#close-pdf-nav').addEventListener('click',()=>setPdfNavigation(false));
function setPdfTab(tab){
 document.querySelectorAll('[data-pdf-tab]').forEach(b=>{const selected=b.dataset.pdfTab===tab;b.classList.toggle('active',selected);b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1});
 ['contents','pages','saved','search'].forEach(name=>$(`#panel-${name}`).hidden=name!==tab);
 if(tab==='search')setTimeout(()=>$('#pdf-find').focus(),0);
}
document.querySelectorAll('[data-pdf-tab]').forEach(button=>button.addEventListener('click',()=>setPdfTab(button.dataset.pdfTab)));
$('.pdf-nav-tabs').addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();e.stopPropagation();const names=['contents','pages','saved','search'],current=document.activeElement.dataset.pdfTab;const index=(names.indexOf(current)+(e.key==='ArrowRight'?1:names.length-1))%names.length;setPdfTab(names[index]);$(`#tab-${names[index]}`).focus()});
function goToPdfPage(page){if(!pdf)return;pdfPage=Math.max(1,Math.min(pdf.numPages,Math.floor(page)||1));pdfPageInputEditing=false;$('#page-input').value=pdfPage;if(pdfView!=='continuous')$('#reader-body').scrollTop=0;if(innerWidth<900&&!$('#pdf-workspace').classList.contains('nav-closed'))setPdfNavigation(false);else drawPage()}
function highlightActiveThumbnail(){document.querySelectorAll('[data-pdf-page]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.pdfPage)===pdfPage);b.setAttribute('aria-current',Number(b.dataset.pdfPage)===pdfPage?'page':'false')})}
async function setupPdfNavigation(doc,token){
 $('#panel-contents').innerHTML='<p class="nav-empty">Looking for chapters…</p>';
 $('#panel-pages').innerHTML=Array.from({length:doc.numPages},(_,i)=>`<button class="page-preview" data-pdf-page="${i+1}" aria-label="Go to page ${i+1}"><span class="thumbnail-placeholder">${i+1}</span><canvas aria-hidden="true"></canvas><span class="preview-caption">${i+1}</span></button>`).join('');
 highlightActiveThumbnail();
 thumbnailObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){thumbnailObserver?.unobserve(entry.target);thumbnailQueue.push({button:entry.target,page:Number(entry.target.dataset.pdfPage),doc,token})}}drainThumbnailQueue()},{root:$('#panel-pages'),rootMargin:'150px'});
 $('#panel-pages').querySelectorAll('[data-pdf-page]').forEach(b=>thumbnailObserver.observe(b));
 try{
 const outline=await doc.getOutline();if(token!==documentToken)return;
 function flatten(items,depth=0){return items.map(item=>{const index=pdfOutline.push(item)-1;return `<button class="outline-entry" data-outline="${index}" style="--depth:${Math.min(depth,5)}">${esc(item.title||'Untitled chapter')}</button>${item.items?.length?flatten(item.items,depth+1):''}`}).join('')}
 $('#panel-contents').innerHTML=outline?.length?flatten(outline):'<div class="nav-empty"><span class="outline-empty-icon">'+icon('book')+'</span><strong>No embedded chapters</strong><p>This PDF has no table of contents. Browse its pages or search for a word instead.</p><button class="browse-pages" data-show-pages>Browse pages '+icon('arrow-right')+'</button></div>';
 setPdfTab(outline?.length?'contents':'pages');
 }catch{if(token===documentToken){$('#panel-contents').innerHTML='<p class="nav-empty">Chapter navigation is unavailable for this document. Try Pages or Search.</p>';setPdfTab('pages')}}
}
async function drainThumbnailQueue(){
 if(thumbnailBusy)return;thumbnailBusy=true;
 try{while(thumbnailQueue.length){const {button,page,doc,token}=thumbnailQueue.shift();if(token!==documentToken||!$('#reader').open)continue;
  try{const pdfpage=await doc.getPage(page);if(token!==documentToken)continue;const base=pdfpage.getViewport({scale:1});const viewport=pdfpage.getViewport({scale:132/base.width});const canvas=button.querySelector('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);const task=pdfpage.render({canvasContext:canvas.getContext('2d'),viewport});thumbnailTasks.add(task);try{await task.promise}finally{thumbnailTasks.delete(task)}if(token===documentToken)button.classList.add('thumbnail-ready')}catch{/* Closing or switching documents cancels thumbnail work. */}
 }}finally{thumbnailBusy=false;if(thumbnailQueue.length)drainThumbnailQueue()}
}
$('#pdf-navigation').addEventListener('click',async e=>{
 const page=e.target.closest('[data-pdf-page]');if(page)goToPdfPage(Number(page.dataset.pdfPage));
 if(e.target.closest('[data-show-pages]'))setPdfTab('pages');
 const chapter=e.target.closest('[data-outline]');if(chapter&&pdf){const doc=pdf,token=documentToken;try{let destination=pdfOutline[Number(chapter.dataset.outline)]?.dest;if(typeof destination==='string')destination=await doc.getDestination(destination);if(!Array.isArray(destination)||destination[0]==null)return;const index=typeof destination[0]==='number'?destination[0]:await doc.getPageIndex(destination[0]);if(token===documentToken)goToPdfPage(index+1)}catch{readerFeedback('This chapter destination could not be opened')}}
 const match=e.target.closest('[data-search-page]');if(match){goToPdfPage(Number(match.dataset.searchPage));setTimeout(()=>$('#reader-body .pdf-text-match')?.scrollIntoView({block:'center',behavior:'smooth'}),200)}
});
function highlightPdfMatches(){
 const query=pdfSearchQuery.toLowerCase();$('#reader-body').querySelectorAll('.textLayer span').forEach(span=>span.classList.toggle('pdf-text-match',!!query&&span.textContent.toLowerCase().includes(query)));
}
$('#pdf-find').addEventListener('input',()=>{clearTimeout(pdfSearchTimer);++pdfSearchGeneration;pdfSearchTimer=setTimeout(searchPdf,250)});
$('#pdf-find').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(pdfSearchTimer);searchPdf()}});
async function searchPdf(){
 const doc=pdf;if(!doc)return;const query=$('#pdf-find').value.trim();pdfSearchQuery=query;highlightPdfMatches();const generation=++pdfSearchGeneration,token=documentToken;
 const result=$('#pdf-search-results'),status=$('#pdf-search-status');result.innerHTML='';
 if(!query){status.textContent='Search across all pages. Text-based PDFs only.';return}
 const lower=query.toLowerCase();let matchingPages=0,totalMatches=0,pagesWithText=0;
 try{for(let number=1;number<=doc.numPages;number++){
  if(token!==documentToken||generation!==pdfSearchGeneration)return;
  status.textContent=`Searching page ${number} of ${doc.numPages}…`;
  let text=pdfTextCache.get(number);
  if(text===undefined){const page=await doc.getPage(number);const content=await page.getTextContent();text=content.items.map(i=>i.str||'').join(' ').replace(/\s+/g,' ');if(token!==documentToken||generation!==pdfSearchGeneration)return;pdfTextCache.set(number,text)}
  if(text.trim())pagesWithText++;
  const at=text.toLowerCase().indexOf(lower);if(at<0)continue;
  matchingPages++;let count=0,from=0;while((from=text.toLowerCase().indexOf(lower,from))!==-1){count++;from+=lower.length}totalMatches+=count;
  const snippetStart=Math.max(0,at-45),snippetEnd=Math.min(text.length,at+query.length+90);
  const snippet=(snippetStart?'…':'')+esc(text.slice(snippetStart,at))+'<mark>'+esc(text.slice(at,at+query.length))+'</mark>'+esc(text.slice(at+query.length,snippetEnd))+(snippetEnd<text.length?'…':'');
  result.insertAdjacentHTML('beforeend',`<button class="pdf-search-hit" data-search-page="${number}"><strong>Page ${number}<span>${count} ${count===1?'match':'matches'}</span></strong><span>${snippet}</span></button>`);
 }
 if(token===documentToken&&generation===pdfSearchGeneration)status.textContent=matchingPages?`${totalMatches} ${totalMatches===1?'match':'matches'} across ${matchingPages} ${matchingPages===1?'page':'pages'}`:pagesWithText?'No matches. Try a different word.':'No searchable text found. Scanned pages need OCR before they can be searched.';
 }catch{if(token===documentToken&&generation===pdfSearchGeneration)status.textContent='Search could not finish. You can still browse the pages.'}
}

const systemColorScheme=matchMedia('(prefers-color-scheme: dark)');
let siteThemeMode='system';try{siteThemeMode=localStorage.getItem('htb-site-theme')||'system'}catch{}if(!['light','dark','system'].includes(siteThemeMode))siteThemeMode='system';
function applySiteTheme(){
 const dark=siteThemeMode==='dark'||(siteThemeMode==='system'&&systemColorScheme.matches);document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.style.colorScheme=dark?'dark':'light';const toggle=$('#site-theme');toggle.innerHTML=icon(dark?'sun':'moon');toggle.setAttribute('aria-pressed',String(dark));toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');toggle.title=dark?'Switch to light mode':'Switch to dark mode';document.querySelector('meta[name="theme-color"]').content=dark?'#141518':'#f7f9f6';applyReaderPreferences();
}
$('#site-theme').addEventListener('click',()=>{siteThemeMode=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('htb-site-theme',siteThemeMode)}catch{}applySiteTheme()});
systemColorScheme.addEventListener('change',()=>{if(siteThemeMode==='system')applySiteTheme()});
applySiteTheme();
// PDF reading modes, touch navigation, page bookmarks, and real fullscreen.
let pdfView=load('htb-pdf-view','single');if(!['single','continuous','spread'].includes(pdfView))pdfView='single';
let pdfFit=load('htb-pdf-fit','width');if(!['page','width'].includes(pdfFit))pdfFit='width';
let multiGeneration=0,multiObserver=null,multiQueue=[],multiBusy=false,multiRenders=new Map(),multiTasks=new Set(),multiTextTasks=new Set(),multiKey='',multiTrackingPaused=false,multiScrollFrame=0;
const pageBookmarks=load('htb-page-bookmarks',{});
function pdfFitScale(base,columns=1){const body=$('#reader-body'),style=getComputedStyle(body);const horizontal=parseFloat(style.paddingLeft)+parseFloat(style.paddingRight),vertical=parseFloat(style.paddingTop)+parseFloat(style.paddingBottom);const width=Math.max(80,(body.clientWidth-horizontal-(columns-1)*18)/columns);const height=Math.max(100,body.clientHeight-vertical-(pdfView==='single'?0:26));return Math.max(.05,pdfFit==='page'?Math.min(width/base.width,height/base.height):width/base.width)}
function updatePdfControls(){
 if(!pdf)return;if(!pdfPageInputEditing)$('#page-input').value=pdfPage;$('#prev-page').disabled=$('#bottom-prev').disabled=pdfPage<=1;$('#next-page').disabled=$('#bottom-next').disabled=pdfPage>=pdf.numPages;$('#bottom-page-counter').textContent=`${pdfPage} / ${pdf.numPages}`;$('#zoom-label').textContent=Math.round(zoom*100)+'%';$('#pdf-view').value=pdfView;
 $('#fit-page').classList.toggle('active',pdfFit==='page');$('#fit-width').classList.toggle('active',pdfFit==='width');$('#fit-page').setAttribute('aria-pressed',pdfFit==='page');$('#fit-width').setAttribute('aria-pressed',pdfFit==='width');$('#reader-body').classList.toggle('is-zoomed',zoom>1.05);
 const marked=(pageBookmarks[currentItem.id]||[]).includes(pdfPage);$('#save-page').setAttribute('aria-pressed',marked);$('#save-page').setAttribute('aria-label',marked?'Remove bookmark for this page':'Bookmark current page');$('#save-page').title=marked?'Remove page bookmark':'Bookmark this page';
 syncPdfHash();updateReadingProgress();highlightActiveThumbnail();
}
function setPdfFit(mode){pdfFit=mode;save('htb-pdf-fit',mode);zoom=1;drawPage()}
$('#pdf-view').value=pdfView;$('#pdf-view').addEventListener('change',e=>{pdfView=e.target.value;save('htb-pdf-view',pdfView);zoom=1;stopMultiView();drawPage()});
$('#bottom-prev').addEventListener('click',()=>changePage(-1));$('#bottom-next').addEventListener('click',()=>changePage(1));
function stopMultiView(){++multiGeneration;multiObserver?.disconnect();multiObserver=null;multiQueue=[];multiTasks.forEach(t=>t.cancel());multiTextTasks.forEach(t=>t.cancel());multiTasks.clear();multiTextTasks.clear();multiRenders=new Map();multiKey='';cancelAnimationFrame(multiScrollFrame);multiTrackingPaused=false;$('#pdf-multi').replaceChildren()}
async function drawMultiPage(){
 const doc=pdf,docToken=documentToken,container=$('#pdf-multi'),body=$('#reader-body');if(!doc)return;
 $('#pdf-page').hidden=true;$('#pdf-page').style.display='none';container.hidden=false;body.classList.toggle('is-continuous',pdfView==='continuous');body.classList.toggle('is-spread',pdfView==='spread');$('#reader-status').hidden=true;
 const pairStart=pdfPage%2?pdfPage:pdfPage-1;const key=`${docToken}|${pdfView}|${body.clientWidth}|${body.clientHeight}|${pdfFit}|${zoom}|${pdfView==='spread'?pairStart:''}`;
 if(key===multiKey){scrollMultiToPage(pdfPage);return}
 stopMultiView();multiKey=key;multiTrackingPaused=true;const generation=multiGeneration;const first=await doc.getPage(pdfPage);if(docToken!==documentToken||generation!==multiGeneration)return;
 const base=first.getViewport({scale:1,rotation:first.rotate}),scale=pdfFitScale(base,pdfView==='spread'?2:1)*zoom,viewport=first.getViewport({scale,rotation:first.rotate});
 const pageNumbers=pdfView==='continuous'?Array.from({length:doc.numPages},(_,i)=>i+1):[pairStart,pairStart+1].filter(n=>n<=doc.numPages);
 container.innerHTML=pageNumbers.map(n=>`<section class="multi-page-shell" data-multi-page="${n}" aria-label="PDF page ${n}" style="width:${viewport.width}px"><div class="pdf-page multi-pdf-page" style="display:block;width:${viewport.width}px;height:${viewport.height}px"><span class="multi-page-placeholder">Page ${n}</span></div><span class="multi-page-caption">${n} / ${doc.numPages}</span></section>`).join('');
 container.dataset.view=pdfView;container.style.setProperty('--spread-gap','18px');
 multiObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting&&entry.target.dataset.rendered!=='true'&&!multiQueue.some(job=>job.shell===entry.target)){multiQueue.push({shell:entry.target,doc,docToken,generation,scale})}drainMultiQueue()},{root:body,rootMargin:'500px'});
 container.querySelectorAll('.multi-page-shell').forEach(shell=>multiObserver.observe(shell));scrollMultiToPage(pdfPage);
 const target=container.querySelector(`[data-multi-page="${pdfPage}"]`);if(target)await renderMultiShell({shell:target,doc,docToken,generation,scale});
 if(docToken===documentToken&&generation===multiGeneration){scrollMultiToPage(pdfPage);multiTrackingPaused=false;updatePdfControls()}
}
function scrollMultiToPage(number){const shell=$(`#pdf-multi [data-multi-page="${number}"]`);if(!shell)return;if(pdfView==='continuous'){const body=$('#reader-body');body.scrollTop+=shell.getBoundingClientRect().top-body.getBoundingClientRect().top-parseFloat(getComputedStyle(body).paddingTop)}else $('#reader-body').scrollTop=0;$('#pdf-multi').querySelectorAll('.multi-page-shell').forEach(el=>el.classList.toggle('current-page',Number(el.dataset.multiPage)===number))}
async function renderMultiShell(job){
 const {shell,doc,docToken,generation,scale}=job;if(docToken!==documentToken||generation!==multiGeneration||shell.dataset.rendered==='true')return;
 const number=Number(shell.dataset.multiPage);if(multiRenders.has(number))return multiRenders.get(number);
 const promise=(async()=>{try{
  const page=await doc.getPage(number);if(docToken!==documentToken||generation!==multiGeneration)return;const viewport=page.getViewport({scale:pdfFitScale(page.getViewport({scale:1}),pdfView==='spread'?2:1)*zoom}),wrap=shell.querySelector('.multi-pdf-page');const canvas=document.createElement('canvas'),layer=document.createElement('div');layer.className='textLayer';
  const dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(12e6/(viewport.width*viewport.height)));canvas.width=Math.floor(viewport.width*dpr);canvas.height=Math.floor(viewport.height*dpr);canvas.style.width=viewport.width+'px';canvas.style.height=viewport.height+'px';shell.style.width=viewport.width+'px';wrap.style.width=viewport.width+'px';wrap.style.height=viewport.height+'px';wrap.style.setProperty('--scale-factor',viewport.scale);wrap.replaceChildren(canvas,layer);
  const task=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:dpr!==1?[dpr,0,0,dpr,0,0]:null});multiTasks.add(task);try{await task.promise}finally{multiTasks.delete(task)}if(docToken!==documentToken||generation!==multiGeneration)return;
  const textContent=await page.getTextContent();if(docToken!==documentToken||generation!==multiGeneration)return;const lib=await getPdfjs();const textTask=new lib.TextLayer({textContentSource:textContent,container:layer,viewport});multiTextTasks.add(textTask);try{await textTask.render()}finally{multiTextTasks.delete(textTask)}if(docToken!==documentToken||generation!==multiGeneration)return;
  shell.dataset.rendered='true';canvas.dataset.renderedPage=number;canvas.dataset.renderedItem=currentItem.id;highlightPdfMatches();evictDistantPages();
 }catch(error){if(docToken!==documentToken||generation!==multiGeneration||['RenderingCancelledException','AbortException'].includes(error.name))return;const placeholder=shell.querySelector('.multi-page-placeholder');if(placeholder)placeholder.textContent='Could not display this page. Try Single page view.';readerFeedback('A page could not be rendered. Try Single page view.')}finally{if(generation===multiGeneration)multiRenders.delete(number)}})();
 multiRenders.set(number,promise);return promise;
}
async function drainMultiQueue(){if(multiBusy)return;multiBusy=true;try{while(multiQueue.length){const job=multiQueue.shift();if(job.docToken!==documentToken||job.generation!==multiGeneration)continue;await renderMultiShell(job)}}finally{multiBusy=false;if(multiQueue.length)drainMultiQueue()}}
function evictDistantPages(){if(pdfView!=='continuous')return;const shells=[...$('#pdf-multi').querySelectorAll('[data-rendered="true"]')];if(shells.length<=8)return;const body=$('#reader-body'),bounds=body.getBoundingClientRect();shells.sort((a,b)=>Math.abs(b.getBoundingClientRect().top-bounds.top)-Math.abs(a.getBoundingClientRect().top-bounds.top));for(const shell of shells.slice(0,shells.length-8)){const r=shell.getBoundingClientRect();if(r.bottom<bounds.top-body.clientHeight*2||r.top>bounds.bottom+body.clientHeight*2){shell.querySelector('.multi-pdf-page').replaceChildren();shell.dataset.rendered='false'}}}
$('#reader-body').addEventListener('scroll',()=>{if(pdfView!=='continuous'||!pdf||multiTrackingPaused||!$('#reader').open)return;cancelAnimationFrame(multiScrollFrame);multiScrollFrame=requestAnimationFrame(()=>{const shells=[...$('#pdf-multi').querySelectorAll('.multi-page-shell')];if(!shells.length)return;const line=$('#reader-body').getBoundingClientRect().top+Math.min(140,$('#reader-body').clientHeight*.25);let low=0,high=shells.length-1;while(low<high){const mid=Math.ceil((low+high)/2);if(shells[mid].getBoundingClientRect().top<=line)low=mid;else high=mid-1}const number=Number(shells[low].dataset.multiPage);if(number!==pdfPage){pdfPage=number;updatePdfControls();shells.forEach(s=>s.classList.toggle('current-page',s===shells[low]))}})},{passive:true});
let touchOrigin=null;
$('#reader-body').addEventListener('touchstart',e=>{touchOrigin=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY,time:Date.now()}:null},{passive:true});
$('#reader-body').addEventListener('touchcancel',()=>touchOrigin=null,{passive:true});
$('#reader-body').addEventListener('touchend',e=>{const origin=touchOrigin;touchOrigin=null;if(!origin||pdfPinchBlocked||!pdf||pdfView==='continuous'||zoom>1.05||e.changedTouches.length!==1||getSelection()?.toString())return;const body=$('#reader-body');if(body.scrollWidth>body.clientWidth+5)return;const touch=e.changedTouches[0],dx=touch.clientX-origin.x,dy=touch.clientY-origin.y;if(Date.now()-origin.time<800&&Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6)changePage(dx<0?1:-1)},{passive:true});
// Two-finger PDF zoom. Keep native one-finger scrolling and browser zoom elsewhere.
let pdfPinch=null,pdfPinchBlocked=false;
const touchDistance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
function cancelPdfPinch(){if(pdfPinch){pdfPinch.surface.style.transform='';pdfPinch.surface.style.transformOrigin='';pdfPinch.surface.style.willChange=''}pdfPinch=null;pdfPinchBlocked=false;$('#reader-body').classList.remove('is-pinching')}
$('#reader-body').addEventListener('touchstart',e=>{
 if(!pdf||e.touches.length!==2)return;
 e.preventDefault();touchOrigin=null;pdfPinchBlocked=true;
 if(pdfPinch)return;
 const surface=$(pdfView==='single'?'#pdf-page':'#pdf-multi'),x=(e.touches[0].clientX+e.touches[1].clientX)/2,y=(e.touches[0].clientY+e.touches[1].clientY)/2;
 const pages=pdfView==='single'?[surface]:[...surface.querySelectorAll('.multi-page-shell')];
 const anchor=pages.find(el=>{const r=el.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom})||pages.find(el=>Number(el.dataset.multiPage)===pdfPage)||surface;
 const rect=anchor.getBoundingClientRect(),whole=surface.getBoundingClientRect();
 pdfPinch={surface,distance:Math.max(10,touchDistance(e.touches)),startZoom:zoom,nextZoom:zoom,x,y,fx:(x-rect.left)/rect.width,fy:(y-rect.top)/rect.height,page:Number(anchor.dataset.multiPage)||pdfPage,token:documentToken};
 surface.style.transformOrigin=`${x-whole.left}px ${y-whole.top}px`;surface.style.willChange='transform';$('#reader-body').classList.add('is-pinching');
},{passive:false});
$('#reader-body').addEventListener('touchmove',e=>{
 if(!pdfPinch)return;e.preventDefault();if(e.touches.length!==2)return;
 pdfPinch.nextZoom=Math.max(.5,Math.min(4,pdfPinch.startZoom*touchDistance(e.touches)/pdfPinch.distance));
 pdfPinch.surface.style.transform=`scale(${pdfPinch.nextZoom/pdfPinch.startZoom})`;
 $('#zoom-label').textContent=Math.round(pdfPinch.nextZoom*100)+'%';touchOrigin=null;
},{passive:false});
$('#reader-body').addEventListener('touchend',async e=>{
 if(!pdfPinch){if(!e.touches?.length)pdfPinchBlocked=false;return}
 if(e.touches.length>=2)return;
 const gesture=pdfPinch;cancelPdfPinch();pdfPinchBlocked=e.touches.length>0;touchOrigin=null;
 if(gesture.token!==documentToken||!pdf||!$('#reader').open)return;
 zoom=gesture.nextZoom;await drawPage();
 if(gesture.token!==documentToken||!pdf||!$('#reader').open)return;
 const anchor=$(pdfView==='single'?'#pdf-page':`#pdf-multi [data-multi-page="${gesture.page}"]`);if(!anchor)return;
 const rect=anchor.getBoundingClientRect(),body=$('#reader-body');body.scrollLeft+=rect.left+gesture.fx*rect.width-gesture.x;body.scrollTop+=rect.top+gesture.fy*rect.height-gesture.y;
},{passive:true});
$('#reader-body').addEventListener('touchcancel',()=>{const active=!!pdfPinch;cancelPdfPinch();if(active&&pdf&&$('#reader').open)drawPage()},{passive:true});
function renderPageBookmarks(){
 if(!currentItem||!pdf)return;const pages=(pageBookmarks[currentItem.id]||[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=pdf.numPages).sort((a,b)=>a-b);pageBookmarks[currentItem.id]=pages;
 $('#page-bookmarks-list').innerHTML=pages.length?pages.map(n=>`<div class="saved-page-row"><button data-jump-saved="${n}">${icon('bookmark')}<span>Page ${n}</span>${icon('arrow-right')}</button><button class="remove-page-bookmark" data-remove-saved="${n}" aria-label="Remove bookmark for page ${n}">${icon('close')}</button></div>`).join(''):'<div class="nav-empty"><strong>A shortcut back to a good page.</strong><p>Use the page bookmark button above to save your place. Saved pages stay in this browser.</p></div>';
}
function togglePageBookmark(number=pdfPage){if(!pdf||!currentItem)return;const id=currentItem.id,pages=pageBookmarks[id]||[];const index=pages.indexOf(number);if(index>=0)pages.splice(index,1);else{pages.push(number);state.saved.add(id);save('htb-saved',[...state.saved]);render();updateReaderBookmark()}pageBookmarks[id]=pages;save('htb-page-bookmarks',pageBookmarks);renderPageBookmarks();updatePdfControls();readerFeedback(index>=0?`Page ${number} bookmark removed`:`Page ${number} bookmarked`)}
$('#save-page').addEventListener('click',()=>togglePageBookmark());$('#save-current-page').addEventListener('click',()=>{if(!(pageBookmarks[currentItem?.id]||[]).includes(pdfPage))togglePageBookmark()});
$('#page-bookmarks-list').addEventListener('click',e=>{const remove=e.target.closest('[data-remove-saved]'),jump=e.target.closest('[data-jump-saved]');if(remove)togglePageBookmark(Number(remove.dataset.removeSaved));if(jump)goToPdfPage(Number(jump.dataset.jumpSaved))});
let fallbackFullscreen=false;
function fullscreenElement(){return document.fullscreenElement||document.webkitFullscreenElement}
function updateFullscreenControl(){const active=!!fullscreenElement()||fallbackFullscreen;$('#reader').classList.toggle('reader-expanded',active);$('#reader-focus').setAttribute('aria-pressed',active);$('#reader-focus').setAttribute('aria-label',active?(fallbackFullscreen?'Exit full-window view':'Exit fullscreen'):'Enter fullscreen');$('#reader-focus').title=active?'Exit fullscreen (F)':'Fullscreen (F)';$('#reader-focus').innerHTML=icon(active?'minimize':'maximize');if(pdf&&$('#reader').open)requestAnimationFrame(()=>drawPage())}
async function toggleReaderFullscreen(){
 if(fullscreenElement()){try{await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}fallbackFullscreen=false;updateFullscreenControl();return}
 if(fallbackFullscreen){fallbackFullscreen=false;updateFullscreenControl();return}
 const target=$('#reader .reader-shell');$('#reader').classList.add('reader-expanded');
 try{
  if(target.requestFullscreen){if(document.fullscreenEnabled===false)throw Error('Fullscreen is blocked');await target.requestFullscreen()}
  else if(target.webkitRequestFullscreen){if(document.webkitFullscreenEnabled===false)throw Error('Fullscreen is blocked');await new Promise((resolve,reject)=>{const done=()=>{clearTimeout(timer);document.removeEventListener('webkitfullscreenchange',done);fullscreenElement()?resolve():reject(Error('Fullscreen is unavailable'))};const timer=setTimeout(done,1000);document.addEventListener('webkitfullscreenchange',done,{once:true});try{target.webkitRequestFullscreen()}catch(error){clearTimeout(timer);document.removeEventListener('webkitfullscreenchange',done);reject(error)}})}
  else throw Error('Fullscreen is unavailable');
  if(!fullscreenElement())throw Error('Fullscreen did not activate');fallbackFullscreen=false;
 }
 catch{fallbackFullscreen=true;readerFeedback('Full-window view enabled. Browser fullscreen is blocked in this preview.')}
 updateFullscreenControl();
}
function leaveFullscreen(){fallbackFullscreen=false;try{const result=fullscreenElement()&&(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?.());result?.catch?.(()=>{})}catch{}$('#reader').classList.remove('reader-expanded');$('#reader-focus').setAttribute('aria-pressed','false');$('#reader-focus').setAttribute('aria-label','Enter fullscreen');$('#reader-focus').innerHTML=icon('maximize')}
document.addEventListener('fullscreenchange',updateFullscreenControl);document.addEventListener('webkitfullscreenchange',updateFullscreenControl);
$('#reader').addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key.toLowerCase()==='f'){e.preventDefault();toggleReaderFullscreen()}if(currentItem?.format!=='markdown'&&pdf){if(e.key==='Home'){e.preventDefault();goToPdfPage(1)}if(e.key==='End'){e.preventDefault();goToPdfPage(pdf.numPages)}}});

async function init(){try{const response=await fetch('assets/catalog.json?v=3.3');if(!response.ok)throw Error('Catalog unavailable');state.items=await response.json();state.saved=new Set([...state.saved].filter(id=>state.items.some(i=>i.id===id)));render();schedulePdfWarmup();const params=new URLSearchParams(location.hash.slice(1));if(params.has('sheet'))openReader(params.get('sheet'),params.has('page')?Number(params.get('page')):null,params.has('pos')?Number(params.get('pos')):null)}catch(err){console.error(err);$('#cards').innerHTML='<p>Could not load the library. Please refresh the page or visit the <a href="https://github.com/anuprm/HTB-All-Cheatsheets">GitHub repository</a>.</p>'}}
addEventListener('hashchange',()=>{const params=new URLSearchParams(location.hash.slice(1));const id=params.get('sheet');if(id&&state.items.length)openReader(id,params.has('page')?Number(params.get('page')):null,params.has('pos')?Number(params.get('pos')):null);else if(!id&&$('#reader').open)closeReader()});
init();
