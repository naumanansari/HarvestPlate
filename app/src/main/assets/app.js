/* Harvest Plate v2.1 app logic */
{
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem('hp_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('hp_'+k,JSON.stringify(v))}catch(e){}}};
const pad=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const TODAY=dkey();
const APP=typeof window.HPAndroid!=='undefined';
const BUNDLED=window.BUNDLED||{};

/* ============ LANGUAGE ============ */
let LANG=ls.get('lang','en');if(!LORDER.includes(LANG)&&LANG!=='en')LANG='en';
const LI=()=>LORDER.indexOf(LANG);
function t(s,v){let r=LANG==='en'?s:((STR[s]&&STR[s][LI()])||s);if(v)for(const k in v)r=r.split('{'+k+'}').join(v[k]);return r}
const nm=f=>LANG==='en'?f.n:((FN[f.id]||[])[LI()]||f.n);
const catN=c=>c==='All'?t('All'):LANG==='en'?c:((CATN[c]||[])[LI()]||c);
const nuN=n=>LANG==='en'?n.n:((NUN[n.k]||[])[LI()]||n.n);
const regN=k=>LANG==='en'?REG[k].n:((REGN[k]||[])[LI()]||REG[k].n);
const monN=i=>LANG==='en'?MON[i]:((MONN[LANG]||MON)[i]);
function subNames(f){const a=[];if(LANG!=='en')a.push(esc(f.n));if(LANG!=='ur'&&f.ln[0]&&f.ln[0]!==f.n)a.push(esc(f.ln[0]));if(LANG!=='ar'&&f.ln[1])a.push(`<span dir="rtl" lang="ar">${esc(f.ln[1])}</span>`);return a}
function applyLang(){
 const rtl=RTL.includes(LANG);document.documentElement.lang=LANG;document.documentElement.dir=rtl?'rtl':'ltr';
 const fonts={ur:'Noto+Nastaliq+Urdu:wght@400;700',ar:'Noto+Naskh+Arabic:wght@400;700'};
 $('#langFont')?.remove();
 if(fonts[LANG]){const l=document.createElement('link');l.id='langFont';l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${fonts[LANG]}&display=swap`;document.head.appendChild(l)}
 document.documentElement.dataset.lang=LANG;
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-tp]').forEach(el=>el.placeholder=t(el.dataset.tp));
 $$('[data-ta]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.ta)));
 $$('select[data-topts] option').forEach(o=>{if(!o.dataset.en)o.dataset.en=o.textContent;o.textContent=t(o.dataset.en)});
}

/* ============ STATE ============ */
const S={reg:'eu',how:'',month:new Date().getMonth()+1,temp:null,prof:ls.get('prof',null),list:ls.get('list',[]),tab:'home',seg:'foods',cat:'All',nut:'fe',per:'serv',open:null,
 cmp:ls.get('cmp',[]),log:ls.get('log',{}),big:ls.get('big',false),seen:ls.get('seen',[]),flipped:ls.get('flipped',[]),quiz:ls.get('quiz',{streak:0,last:'',best:0,total:0,correct:0}),timers:ls.get('timers',{}),
 photoErr:false,qz:null,plateQ:'',gap:null,safe:false,calM:new Date().getMonth()+1,onb:ls.get('onb',0)?-1:0};
F.forEach(f=>{f.tiers={};f.r.split(' ').forEach(x=>{if(x)f.tiers[x.slice(0,2)]=+x[2]});if(f.tiers.pk==null&&f.tiers.sa)f.tiers.pk=f.tiers.sa;
 f.flags=f.fl.split(' ').filter(Boolean);f.ln=LN[f.id]||['',''];f.wk=WK[f.id]||[f.n];const g=(G[f.id]||'||').split('|');f.pick=g[0];f.store=g[1];f.prep=g[2];
 f.all=[f.n,...f.ln,...(FN[f.id]||[])].join(' ').toLowerCase()});
const byId=Object.fromEntries(F.map(f=>[f.id,f]));
const CC={'Fruit':'#c2412d','Vegetables':'#3f7a2a','Dried fruit':'#8a4b23','Nuts & seeds':'#9a6a3a','Legumes & grains':'#a8742a','Dairy & eggs':'#5e7fa3','Fish & meat':'#2f6f8a','Spices & herbs':'#b5651d','Oils & sweet':'#9a8416'};
const SECT={'Fruit':'Fresh produce','Vegetables':'Fresh produce','Dried fruit':'Dry fruits & nuts','Nuts & seeds':'Dry fruits & nuts','Legumes & grains':'Pantry & grains','Oils & sweet':'Oils & spices','Spices & herbs':'Oils & spices','Dairy & eggs':'Dairy & protein','Fish & meat':'Dairy & protein'};
const VITK=['spin','kale','broc','cabbage','coriander','moringa','mint','methil','prune'];

/* ============ LOCATION ============ */
function tzRegion(){
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const [a,b='']=tz.split('/');
 if(tz==='Europe/Istanbul')return'me';
 if(a==='Asia'){if(b==='Karachi')return'pk';if(/Kolkata|Calcutta|Dhaka|Kathmandu|Katmandu|Colombo|Thimphu|Kabul/.test(b))return'sa';
  if(/Bangkok|Jakarta|Manila|Ho_Chi_Minh|Saigon|Kuala_Lumpur|Singapore|Yangon|Rangoon|Phnom_Penh|Vientiane|Makassar|Jayapura|Pontianak|Brunei|Kuching|Dili/.test(b))return'se';
  if(/Shanghai|Tokyo|Seoul|Hong_Kong|Taipei|Macau|Ulaanbaatar|Pyongyang|Chongqing|Harbin|Urumqi/.test(b))return'ea';return'me'}
 if(a==='Africa'){if(/Cairo|Casablanca|Algiers|Tunis|Tripoli|El_Aaiun|Ceuta|Khartoum/.test(b))return'me';if(/Johannesburg|Maputo|Harare|Lusaka|Windhoek|Gaborone|Maseru|Mbabane|Blantyre|Lubumbashi/.test(b))return'zs';return'af'}
 if(a==='Europe')return'eu';if(a==='Australia'||a==='Pacific')return'oc';if(a==='Indian')return/Maldives|Chagos/.test(b)?'sa':'af';
 if(a==='America'){if(/Sao_Paulo|Buenos_Aires|Argentina|Santiago|Lima|Bogota|Caracas|La_Paz|Montevideo|Asuncion|Guayaquil|Manaus|Fortaleza|Recife|Belem|Bahia|Cuiaba|Campo_Grande|Porto_Velho|Maceio|Araguaina|Santarem|Rio_Branco|Boa_Vista|Paramaribo|Cayenne|Guyana|Punta_Arenas|Noronha/.test(b))return'sm';
  if(/Mexico|Monterrey|Guatemala|El_Salvador|Tegucigalpa|Managua|Costa_Rica|Panama|Havana|Santo_Domingo|Port-au-Prince|Jamaica|Puerto_Rico|Cancun|Merida|Tijuana|Belize|Barbados|Port_of_Spain|Chihuahua|Hermosillo|Mazatlan|Bahia_Banderas|Martinique|Guadeloupe|Curacao|Aruba|Nassau|St_|Grenada|Dominica|Antigua|Matamoros|Ojinaga/.test(b))return'ca';return'na'}
 return'eu';
}
function geoRegion(lat,lon){
 if(lat>=23.5&&lat<=37.1&&lon>=60.8&&lon<=75.5&&!(lon>71&&lat<29&&lon>72.5&&lat<27))return'pk';
 if(lat<-10&&lon>110)return'oc';if(lon>165||lon<-150)return'oc';
 if(lon>=-82&&lon<=-34&&lat<13)return'sm';
 if(lon>=-118&&lon<=-59&&lat<32.5&&lat>=7)return(lat>25&&lon>-97)?'na':'ca';
 if(lon<-50)return'na';
 if(lat>=36&&lat<=42.5&&lon>=26&&lon<=45)return'me';
 if(lat>=35&&lon>=-25&&lon<=40)return'eu';
 if(lat>=18&&lat<35&&lon>=-18&&lon<=63)return'me';
 if(lat>=12&&lat<45&&lon>=34&&lon<=63)return'me';
 if(lon>=-18&&lon<=52&&lat<18)return lat<-15?'zs':'af';
 if(lat>=5&&lat<=38&&lon>60&&lon<=92)return'sa';
 if(lat<28&&lon>92&&lon<=141)return'se';
 if(lat>=18&&lon>92&&lon<=150)return'ea';
 return'eu';
}
const hemi=()=>REG[S.reg].s;
function inSeason(f,m=S.month){
 if(S.reg==='pk'&&PKS[f.id]&&PKS[f.id].length)return PKS[f.id].includes(m);
 const h=hemi();if(f.ty&&h==='T')return true;if(!f.s.length)return false;const mm=h==='S'?((m+5)%12)+1:m;return f.s.includes(mm)}
const avail=f=>inSeason(f)||!!f.st||(!f.s.length);
const tier=f=>f.tiers[S.reg]||3;
const TS=k=>t({1:'Cheap',2:'Moderate',3:'Pricey'}[k]);
const localScore=f=>(4-tier(f))*2+(inSeason(f)?3:avail(f)?1:0)-(blocked(f)?20:0);

/* ============ NEEDS ============ */
function needs(p){
 const a=+p.age,fe=p.sex==='f',st=fe?p.stage:'',w=+p.weight,h=+p.height;
 const pick=arr=>{for(const [max,v] of arr)if(a<=max)return typeof v==='object'?(fe?v[1]:v[0]):v;return 0};
 const n={ca:pick([[3,700],[8,1000],[18,1300],[50,1000],[70,[1000,1200]],[200,1200]]),fe:pick([[3,7],[8,10],[13,8],[18,[11,15]],[50,[8,18]],[200,8]]),
  k:pick([[3,2000],[8,2300],[13,[2500,2300]],[18,[3000,2300]],[200,[3400,2600]]]),mg:pick([[3,80],[8,130],[13,240],[18,[410,360]],[30,[400,310]],[200,[420,320]]]),
  vc:pick([[3,15],[8,25],[13,45],[18,[75,65]],[200,[90,75]]]),fol:pick([[3,150],[8,200],[13,300],[200,400]]),b12:pick([[3,.9],[8,1.2],[13,1.8],[200,2.4]]),
  vd:a>70?800:600,va:pick([[3,300],[8,400],[13,600],[200,[900,700]]]),o3:pick([[3,.7],[8,.9],[13,[1.2,1]],[200,[1.6,1.1]]]),
  zn:pick([[3,3],[8,5],[13,8],[18,[11,9]],[200,[11,8]]]),ve:pick([[3,6],[8,7],[13,11],[200,15]]),vk:pick([[3,30],[8,55],[13,60],[18,75],[200,[120,90]]])};
 if(st==='preg')Object.assign(n,{ca:a<19?1300:1000,fe:27,k:2900,mg:a<19?400:a<31?350:360,vc:a<19?80:85,fol:600,b12:2.6,va:a<19?750:770,o3:1.4,zn:a<19?12:11});
 if(st==='lact')Object.assign(n,{ca:a<19?1300:1000,fe:a<19?10:9,k:2800,mg:a<19?360:a<31?310:320,vc:a<19?115:120,fol:500,b12:2.8,va:a<19?1200:1300,o3:1.3,zn:a<19?13:12,ve:19});
 const bmr=10*w+6.25*h-5*a+(fe?-161:5);let kcal=bmr*(+p.act);if(st==='preg')kcal+=340;if(st==='lact')kcal+=450;
 const gpk=a<4?1.05:a<14?.95:a<19?.85:a>=65?1.1:.8;
 n.protein=Math.round(w*(st==='preg'?1.1:st==='lact'?1.3:gpk));n.fiber=Math.round(kcal/1000*14);
 return{n,bmr:Math.round(bmr),kcal:Math.round(kcal/10)*10,bmi:w/((h/100)**2)};
}
const DEFP={age:30,sex:'f',weight:62,height:162,act:'1.375',stage:'',cond:[],diet:'all',all:[],name:''};
const prof=()=>S.prof||DEFP;
const N=()=>needs(prof());
const val=(f,k)=>k==='kcal'?f.m[0]:k==='protein'?f.m[1]:k==='carbs'?f.m[2]:k==='fat'?f.m[3]:k==='fiber'?f.m[4]:(f.u[k]||0);
const perServ=(f,k)=>val(f,k)*f.sv[0]/100;
const fmt=v=>v>=100?Math.round(v).toLocaleString():v>=10?String(Math.round(v)):v>=1?String(+v.toFixed(1)):String(+v.toFixed(2));
const MICRO=NU.filter(n=>!['protein','fiber'].includes(n.k));
const UNIT=u=>t(u);

function blocked(f){
 const p=prof(),fl=f.flags;
 if(p.diet==='vegan'&&fl.includes('animal'))return t('Not vegan');
 if(p.diet==='veg'&&(fl.includes('fish')||fl.includes('meat')))return t('Not vegetarian');
 for(const a of p.all||[])if(fl.includes(a)||(a==='nut'&&f.id==='goil'))return t('You avoid this');
 return'';
}
function personalWarn(f){
 const p=prof(),c=p.cond||[],w=[];
 if(c.includes('diab')&&f.flags.includes('sug'))w.push('You noted diabetes: this is high in natural sugar. Keep portions small and pair it with protein or fat.');
 if(c.includes('diab')&&['karela','methi','methil','amla','jamun','kalonji'].includes(f.id))w.push('You noted diabetes: this may lower blood sugar further with your medicine. Watch for lows.');
 if(c.includes('kid')&&(f.flags.includes('k')||perServ(f,'k')>350))w.push('You noted kidney disease: this is high in potassium. Ask your doctor how much is safe.');
 if(c.includes('bp')&&f.flags.includes('na'))w.push('You noted high blood pressure: this food is salty. Rinse it or keep portions small.');
 if(c.includes('chol')&&['ghee','cocoil','paneer','feta'].includes(f.id))w.push('You noted high cholesterol: this is high in saturated fat. Keep it small and prefer plant oils.');
 if(c.includes('thin')&&(VITK.includes(f.id)||perServ(f,'vk')>60))w.push('You take blood thinners: this is high in vitamin K. Keep the amount you eat steady from week to week.');
 if(c.includes('thin')&&['garlic','ginger','turmeric','flax','pom','kalonji'].includes(f.id))w.push('You take blood thinners: normal food amounts are fine, but avoid supplements or very large amounts.');
 if(p.stage==='preg'&&f.id==='papaya')w.push('Pregnancy: eat only fully ripe papaya.');
 if(p.stage==='preg'&&['feta','paneer'].includes(f.id))w.push('Pregnancy: choose pasteurised cheese only.');
 if(p.stage==='preg'&&['karela','methi','methil'].includes(f.id))w.push('Pregnancy: avoid large amounts.');
 if(p.stage==='preg'&&f.id==='sprout')w.push('Pregnancy: eat sprouts cooked, not raw.');
 if(+p.age<5&&f.c==='Nuts & seeds')w.push('Young child: serve ground or as a smooth paste, never whole.');
 if(c.includes('anem')&&perServ(f,'fe')>=2)w.push('Good choice for anaemia. Eat it with a vitamin C food to absorb more iron.');
 return w;
}

/* ============ PHOTOS ============ */
let PH=ls.get('ph2',{});
const savePH=()=>ls.set('ph2',PH);
function photoUrl(f){const p=PH[f.id];if(p&&p.alt&&p.alts)return p.alts[p.alt-1]?.u||'';if(BUNDLED[f.id])return'foods/'+BUNDLED[f.id].f;return p&&!p.hide?p.u||'':''}
function photo(f,cls=''){const u=photoUrl(f);
 return`<div class="ph ${cls}" style="--c:${CC[f.c]}"><span class="phl"><b>${esc(nm(f))}</b></span>${u?`<img src="${esc(u)}" alt="${esc(t('Photo of {x}',{x:nm(f)}))}" loading="lazy" decoding="async">`:''}</div>`}
document.addEventListener('error',e=>{const el=e.target;if(el&&el.tagName==='IMG'&&el.closest('.ph'))el.remove()},true);
const WAPI='https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=640&redirects=1&titles=';
async function resolvePhotos(){
 for(let round=0;round<3;round++){
  const todo=F.filter(f=>!BUNDLED[f.id]&&(!PH[f.id]||(PH[f.id].miss&&PH[f.id].i<f.wk.length)));
  if(!todo.length)break;
  const want=todo.map(f=>({f,t:f.wk[PH[f.id]?.i||0]})).filter(x=>x.t);
  for(let i=0;i<want.length;i+=45){
   const chunk=want.slice(i,i+45);
   let j;try{const r=await fetch(WAPI+encodeURIComponent(chunk.map(x=>x.t).join('|')));j=await r.json()}catch(e){S.photoErr=!Object.keys(BUNDLED).length;if(S.tab==='home')renderHome();return}
   const q=j.query||{},map={};
   (q.normalized||[]).forEach(n=>map[n.from]=n.to);(q.redirects||[]).forEach(n=>map[n.from]=n.to);
   const pages={};Object.values(q.pages||{}).forEach(p=>pages[p.title]=p);
   chunk.forEach(({f,t:tt0})=>{let tt=tt0;for(let k=0;k<3&&map[tt];k++)tt=map[tt];const pg=pages[tt];const ii=PH[f.id]?.i||0;
    if(pg&&pg.thumbnail&&pg.thumbnail.source)PH[f.id]={u:pg.thumbnail.source,file:pg.pageimage||'',i:ii};else PH[f.id]={miss:1,i:ii+1}});
  }
  savePH();
 }
 S.photoErr=false;renderAll();
}
async function anotherPhoto(f){
 const p=PH[f.id]||{};
 if(!p.alts){
  const q=(CQ[f.id]||f.n.replace(/\(.*\)/,'')+' food');
  const url='https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=15&prop=imageinfo&iiprop=url%7Cmime&iiurlwidth=640&gsrsearch='+encodeURIComponent(q);
  try{const j=await(await fetch(url)).json();p.alts=Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index).map(x=>({u:x.imageinfo?.[0]?.thumburl,m:x.imageinfo?.[0]?.mime,file:x.title.replace(/^File:/,'')})).filter(x=>x.u&&/jpeg|png|webp/.test(x.m||''))}catch(e){toast(t('Needs internet to find another photo'));return}
 }
 if(!p.alts.length){toast(t('No other photos found'));return}
 p.alt=((p.alt||0)%p.alts.length)+1;p.hide=0;PH[f.id]=p;savePH();openFood(f.id);
}
function credit(f){
 const p=PH[f.id];let file='',extra='';
 if(p&&p.alt&&p.alts)file=p.alts[p.alt-1]?.file;else if(BUNDLED[f.id]){file=BUNDLED[f.id].src;const b=BUNDLED[f.id];extra=[b.author,b.license].filter(Boolean).join(' · ')}else if(p&&!p.hide)file=p.file;
 if(!file)return'';
 return`<a class="credit" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g,'_'))}" target="_blank" rel="noopener">${esc(t('Photo: Wikimedia Commons'))}${extra?' · '+esc(extra):' · '+esc(t('license & author'))}</a>`;
}
async function saveOffline(btn){
 const urls=F.map(photoUrl).filter(u=>u&&!u.startsWith('foods/'));
 if(!urls.length){toast(Object.keys(BUNDLED).length?t('All photos are already built into the app'):t('Photos need internet (and the Android app)'));resolvePhotos();return}
 let done=0;btn.disabled=true;
 for(const u of urls){await new Promise(r=>{const im=new Image();im.onload=im.onerror=r;im.src=u});done++;btn.textContent=`${done}/${urls.length}`}
 btn.textContent=t('{n} photos saved',{n:done});btn.disabled=false;
}

/* ============ UI HELPERS ============ */
function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2600)}
function badges(f){const x=tier(f);return`${inSeason(f)?`<span class="pill t1">${t('In season')}</span>`:''}<span class="pill t${x}">${TS(x)}</span>`}
function card(f){const bl=blocked(f),sn=subNames(f);return`<button class="fc" data-f="${f.id}">${photo(f)}<span class="fcb"><b>${esc(nm(f))}</b><small>${sn[0]||'&nbsp;'}</small><span class="row4">${bl?`<span class="pill t3">${esc(bl)}</span>`:badges(f)}</span></span></button>`}
function mini(f,extra=''){return`<button class="mini" data-f="${f.id}">${photo(f,'sm')}<span>${esc(nm(f))}</span>${extra}</button>`}
function ring(pc,label,valTxt,color='var(--olive)'){const r=34,c=2*Math.PI*r,p=Math.min(pc,100);return`<div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="${r}" fill="none" stroke="var(--soft)" stroke-width="9"/><circle class="arc" cx="40" cy="40" r="${r}" fill="none" stroke="${pc>=100?'var(--olive)':color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(c*p/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 40 40)"/></svg><b>${Math.round(pc)}%</b><span>${esc(label)}</span>${valTxt?`<small>${esc(valTxt)}</small>`:''}</div>`}
const EVN=k=>t({A:'Strong evidence',B:'Moderate evidence',C:'Early evidence',T:'Traditional use'}[k]);
const EVX={A:'Grade A: several randomised trials or large meta-analyses agree.',B:'Grade B: consistent large observational studies, or a few smaller trials.',C:'Grade C: small, short or early studies; promising but not settled.',T:'Traditional use: long cultural practice with little formal research.'};
function seed(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}}
const enNote=()=>LANG==='en'?'':`<p class="note ennote">${esc(t('Detailed notes are in English for now.'))}</p>`;

/* ============ PLATE LOG ============ */
const plate=(d=TODAY)=>S.log[d]||{};
function setPlate(id,v){const p={...plate()};if(v<=0)delete p[id];else p[id]=Math.round(v*2)/2;S.log[TODAY]=p;
 const keys=Object.keys(S.log).sort();while(keys.length>40)delete S.log[keys.shift()];ls.set('log',S.log)}
function totals(p){const tt={kcal:0};NU.forEach(n=>tt[n.k]=0);for(const [id,s] of Object.entries(p)){const f=byId[id];if(!f)continue;tt.kcal+=perServ(f,'kcal')*s;NU.forEach(n=>tt[n.k]+=perServ(f,n.k)*s)}return tt}
function plateStreak(){let s=0;const d=new Date();if(!Object.keys(plate()).length)d.setDate(d.getDate()-1);for(;;){const k=dkey(d);if(S.log[k]&&Object.keys(S.log[k]).length){s++;d.setDate(d.getDate()-1)}else break}return s}
function gapFood(tt,nd,skip=[]){
 const lows=MICRO.map(n=>({n,pc:tt[n.k]/nd.n[n.k]*100})).sort((a,b)=>a.pc-b.pc);
 for(const low of lows){
  const c=F.filter(f=>!blocked(f)&&!skip.includes(f.id)&&perServ(f,low.n.k)>0&&f.c!=='Spices & herbs').map(f=>({f,s:perServ(f,low.n.k)/nd.n[low.n.k]*(tier(f)===1?1:tier(f)===2?.7:.4)*(inSeason(f)||f.st?1:.6)})).sort((a,b)=>b.s-a.s);
  if(c.length)return{low,f:c[0].f};
 }
 return null;
}
/* balanced plate: target servings per day per group */
const PLATE_T={veg:3,fruit:2,grain:3,prot:2,dairy:2,fat:2};
function groupCounts(p){const g={veg:0,fruit:0,grain:0,prot:0,dairy:0,fat:0,herb:0};for(const [id,s] of Object.entries(p)){const f=byId[id];if(f)g[GROUP(f)]+=s}return g}
function plateSVG(g){
 const seg=(a0,a1,r0,r1)=>{const P=(a,r)=>[60+r*Math.cos(a),60+r*Math.sin(a)];const [x1,y1]=P(a0,r1),[x2,y2]=P(a1,r1),[x3,y3]=P(a1,r0),[x4,y4]=P(a0,r0);const L=a1-a0>Math.PI?1:0;return`M${x1.toFixed(1)} ${y1.toFixed(1)}A${r1} ${r1} 0 ${L} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}L${x3.toFixed(1)} ${y3.toFixed(1)}A${r0} ${r0} 0 ${L} 0 ${x4.toFixed(1)} ${y4.toFixed(1)}Z`};
 const D=Math.PI/180,parts=[['veg','#4f8a3a',-90,54],['fruit','#d0532d',54,90],['grain','#c8962e',90,180],['prot','#8a4b6a',180,270]];
 const fill=k=>Math.min(1,g[k]/PLATE_T[k]);
 return`<svg viewBox="0 0 120 120" class="plateG" role="img" aria-label="${esc(t('Balanced plate'))}"><circle cx="60" cy="60" r="58" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><circle cx="60" cy="60" r="51" fill="none" stroke="var(--line)" stroke-width="1"/>`+
 parts.map(([k,c,a0,a1])=>{const r1=48,r0=8,rf=r0+(r1-r0)*fill(k);return`<path d="${seg(a0*D,a1*D,r0,r1)}" fill="${c}" opacity=".16"/>${fill(k)>0?`<path d="${seg(a0*D,a1*D,r0,rf)}" fill="${c}"/>`:''}<path d="${seg(a0*D,a1*D,r0,r1)}" fill="none" stroke="var(--card)" stroke-width="1.5"/>`}).join('')+
 `<circle cx="104" cy="16" r="13" fill="#5e7fa3" opacity="${.2+.8*fill('dairy')}"/><circle cx="16" cy="104" r="10" fill="#9a8416" opacity="${.2+.8*fill('fat')}"/></svg>`;
}

/* ============ PAIRINGS & SWAPS ============ */
function bestLocal(ids){return ids.map(i=>byId[i]).filter(x=>x&&!blocked(x)).sort((a,b)=>localScore(b)-localScore(a))[0]}
function pairs(f){
 const out=[],add=(g,why)=>{if(g&&g.id!==f.id&&!out.some(o=>o.g&&o.g.id===g.id))out.push({g,why})};
 if(f.id==='turmeric'){add(byId.bpep,'Piperine in black pepper raises curcumin absorption many times over.');add(bestLocal(['loil','goil','oil']),'Curcumin dissolves in fat, so a little oil helps it absorb.')}
 if(f.id==='bpep')add(byId.turmeric,'The classic pair: pepper helps your body absorb turmeric\'s curcumin.');
 if(f.id==='garlic')add(bestLocal(['lentil','moong','tom','spin']),'Crush garlic and wait 10 minutes before cooking to keep more allicin.');
 const isAnimal=f.flags.includes('animal');
 if(!isAnimal&&perServ(f,'fe')>=1.5&&perServ(f,'vc')<15)add(bestLocal(['lemon','guava','amla','kinnow','orange','pepper','tom','kiwi','straw']),'Its vitamin C can multiply the plant iron you absorb from this food.');
 if(perServ(f,'vc')>=25&&perServ(f,'fe')<1.5)add(bestLocal(['lentil','moong','chick','rajma','spin','pumpk','millet']),'Its vitamin C helps you absorb iron from this legume or green.');
 if(perServ(f,'va')>=90||['spin','kale','tom','carrot','swpot','broc','methil'].includes(f.id))add(bestLocal(['loil','goil','oil','sunoil','avo','walnut']),'Vitamins A, E and K and carotenoids need some fat to be absorbed.');
 if(['lentil','chick','bean','tofu','moong','maash','rajma','soy'].includes(f.id))add(bestLocal(['wheat','brice','basmati','millet','jowar']),'Legumes plus grains give all the essential amino acids (complete protein).');
 if(['brice','wheat','millet','oats','quinoa','basmati','barley','jowar'].includes(f.id))add(bestLocal(['lentil','moong','chick','rajma','bean']),'Grains plus legumes give complete protein and more fibre.');
 if(['yog','kefir'].includes(f.id))add(bestLocal(['banana','oats','flax']),'Fibre feeds the live cultures (pro- plus prebiotic).');
 if(perServ(f,'ca')>=150&&!val(f,'vd'))add(bestLocal(['sardine','egg','rohu','mack','salmon']),'Vitamin D helps your gut absorb calcium.');
 if(f.flags.includes('sug'))add(bestLocal(['almond','walnut','peanut','yog']),'Protein and fat slow the sugar rise from sweet foods.');
 if(f.c==='Fish & meat')add(bestLocal(['lemon','garlic','ginger']),'Lemon, garlic and ginger add flavour so you need less salt.');
 if(['spin','lentil','chick','bean','millet','pumpk','sesame','methi','cumin','moringa','methil','moong','maash','rajma','jowar'].includes(f.id))out.push({g:null,why:'Have tea or coffee an hour away from this meal: their tannins block iron.'});
 return out.filter(o=>!o.g||!blocked(o.g)).slice(0,4);
}
function swaps(f){
 const ks=['protein','fiber','ca','fe','k','mg','vc','fol','va','o3','zn'],nd=N().n;
 const vec=x=>ks.map(k=>perServ(x,k)/(nd[k]||1));const a=vec(f),na=Math.hypot(...a)||1;
 return F.filter(x=>x.id!==f.id&&(x.sg||x.c)===(f.sg||f.c)&&!blocked(x)&&avail(x)).map(x=>{const b=vec(x);const cos=a.reduce((s,v,i)=>s+v*b[i],0)/(na*(Math.hypot(...b)||1));return{x,score:cos+(tier(f)-tier(x))*.15}}).sort((p,q)=>q.score-p.score).slice(0,3).map(o=>o.x);
}

/* ============ HOME ============ */
function foodOfDay(){const pool=F.filter(f=>inSeason(f)&&tier(f)<=2&&!blocked(f)&&f.c!=='Spices & herbs');const L=pool.length?pool:F.filter(f=>tier(f)===1&&!blocked(f));return L[Math.floor(seed(TODAY+S.reg)()*L.length)]}
function weatherTip(){
 const reg=REG[S.reg],m=S.month;
 const climate=reg.s==='T'?'Tropical':reg.s==='S'?([12,1,2].includes(m)?'Summer':[6,7,8].includes(m)?'Winter':'Mild'):([6,7,8].includes(m)?'Summer':[12,1,2].includes(m)?'Winter':'Mild');
 const hot=S.temp!=null?S.temp>=28:(climate==='Summer'||climate==='Tropical'),cold=S.temp!=null?S.temp<12:climate==='Winter';
 const tip=hot?'Hot weather: water-rich fruit (watermelon, cucumber, oranges), yogurt, coconut water and lighter meals.':cold?'Cold weather: warming lentil soups, oats, dates, nuts, ginger and root vegetables. Get vitamin D from oily fish and eggs.':'Mild weather: a great time for fresh greens, legumes and seasonal fruit.';
 return{label:S.temp!=null?Math.round(S.temp)+'°C':t(climate),tip:t(tip)};
}
function renderHome(){
 const p=prof(),nd=N(),fod=foodOfDay(),tt=totals(plate()),reg=S.reg;
 const seasonal=F.filter(f=>inSeason(f)&&!blocked(f)).sort((a,b)=>tier(a)-tier(b));
 const best=seasonal.filter(f=>tier(f)<=2);
 const wx=weatherTip(),q=S.quiz,done=q.last===TODAY;
 const R=seed(TODAY),syn=SYN[Math.floor(R()*SYN.length)],nod=NU[Math.floor(seed(TODAY+'n')()*NU.length)];
 const nodTop=F.filter(f=>!blocked(f)&&perServ(f,nod.k)>0&&f.c!=='Spices & herbs').sort((a,b)=>perServ(b,nod.k)/(tier(b))-perServ(a,nod.k)/(tier(a))).slice(0,3);
 const recent=S.seen.slice(-10).reverse().map(i=>byId[i]).filter(Boolean);
 const st=stageFor(p);
 $('#s-home').innerHTML=`
 ${fod?`<button class="hero" data-f="${fod.id}">${photo(fod,'hp')}<span class="heroT"><span class="pill t1">${t('Food of the day')} · ${t('In season')}</span><b>${esc(nm(fod))}</b><i>${subNames(fod).join(' · ')}</i><span>${esc(fod.b)}</span></span></button>`:''}
 ${S.photoErr?`<p class="note banner">${esc(t(APP?'Real food photos load from Wikimedia Commons when you are online, then stay saved for offline use.':'This preview cannot load web images, so food names are shown instead. Real photos appear in the Android app.'))}</p>`:''}
 <div class="greet"><h2>${p.name&&S.prof?esc(t('Hello, {name}',{name:p.name})):esc(t('Hello'))}</h2><p>${esc(t('{m} in {r}: {n} foods are in season and well priced.',{m:monN(S.month-1),r:regN(reg),n:best.length}))}</p>
  <div class="wx"><b>${esc(wx.label)}</b><span>${esc(wx.tip)}</span></div></div>
 ${S.prof?'':`<div class="card accent"><h3>${t('Make it yours')}</h3><p class="sub">${t('Add age, weight, height and health needs for personal targets and safety notes.')}</p><button class="btn" data-go="me">${t('Set up my profile')}</button></div>`}
 <div class="two-c">
  <button class="card tap" data-go="learn"><h3>${t("Today's quiz")}</h3><p class="sub">${done?esc(t('Done: {s}/3. Back tomorrow!',{s:q.today||0})):t('3 quick questions about real food.')}</p><span class="big-n">${q.streak||0}</span><span class="tag">${t('day streak')}</span></button>
  <button class="card tap" data-go="plate"><h3>${t('My plate')}</h3><div class="rings sm">${ring(tt.kcal/nd.kcal*100,t('Energy'),'')}${ring(tt.protein/nd.n.protein*100,nuN(NU[0]),'')}</div></button>
 </div>
 <div class="sec"><h2>${t('Best to buy right now')}</h2><p class="sub">${t('In season and usually cheap where you are.')}</p></div>
 <div class="hs">${(best.length?best:seasonal).slice(0,14).map(card).join('')||`<p class="note">${t('Nothing in season matches your filters this month.')}</p>`}</div>
 <div class="card nod"><span class="pill ev">${t('Nutrient of the day')}</span><h3>${esc(nuN(nod))}</h3><p>${esc(nod.why)}</p><div class="row">${nodTop.map(f=>mini(f)).join('')}</div></div>
 <div class="sec"><h2>${t('Cheap staples all year')}</h2><p class="sub">${t('Dried, stored or always available at a good local price.')}</p></div>
 <div class="hs">${F.filter(f=>!inSeason(f)&&(f.st||f.ty)&&tier(f)===1&&!blocked(f)).sort((a,b)=>localScore(b)-localScore(a)).slice(0,14).map(card).join('')}</div>
 <div class="card syn"><span class="pill ev">${t('Smart pairing of the day')}</span><h3>${esc(syn.t)}</h3><div class="row">${syn.ids.map(i=>mini(byId[i])).join('<span class="plus">+</span>')}</div><p>${esc(syn.e)}</p></div>
 ${recent.length?`<div class="sec"><h2>${t('Recently explored')}</h2></div><div class="hs">${recent.map(card).join('')}</div>`:''}
 <div class="card"><h3>${t('Focus for you')}: ${esc(st.n)}</h3><p class="sub">${esc(st.t)}</p><ul>${st.p.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${st.c?`<div class="warn">${esc(st.c)}</div>`:''}</div>`;
}
function stageFor(p){const a=+p.age;if(p.sex==='f'&&p.stage==='preg')return STAGES[3];if(p.sex==='f'&&p.stage==='lact')return STAGES[4];return a<9?STAGES[0]:a<19?STAGES[1]:a<50?STAGES[2]:a<70?STAGES[5]:STAGES[6]}

/* ============ EXPLORE ============ */
function renderExplore(){
 const segs=[['foods','Foods'],['nut','Nutrients'],['cmp','Compare'],['cal','Calendar']];
 $('#exSeg').innerHTML=segs.map(([k,n])=>`<button aria-pressed="${S.seg===k}" data-seg="${k}">${t(n)}${k==='cmp'&&S.cmp.length?` (${S.cmp.length})`:''}</button>`).join('');
 $$('.exp').forEach(e=>e.hidden=e.id!=='ex-'+S.seg);
 ({foods:renderFoods,nut:renderNut,cmp:renderCmp,cal:renderCal})[S.seg]();
}
const NUQ={protein:['protein'],fiber:['fibre','fiber'],o3:['omega'],ca:['calcium'],fe:['iron'],k:['potassium'],mg:['magnesium'],vc:['vitamin c'],fol:['folate','folic'],b12:['b12'],vd:['vitamin d'],va:['vitamin a'],zn:['zinc'],ve:['vitamin e'],vk:['vitamin k']};
function renderFoods(){
 $('#cats').innerHTML=['All',...CATS].map(c=>`<button aria-pressed="${S.cat===c}" data-cat="${esc(c)}">${esc(catN(c))}</button>`).join('');
 let q=$('#q').value.trim().toLowerCase();const so=$('#sort').value,ol=$('#onlyLocal').value;
 /* natural queries like "iron dry fruits" or "vitamin c": nutrient words rank by that nutrient */
 let nk=null;for(const [k,ws] of Object.entries(NUQ)){for(const w of ws)if(q.includes(w)){nk=k;q=q.replace(w,'').trim()}}
 for(const n of NU){const tn=nuN(n).toLowerCase();if(LANG!=='en'&&tn&&q.includes(tn)){nk=n.k;q=q.replace(tn,'').trim()}}
 let cq=null;for(const c of CATS){for(const w of [c.toLowerCase(),catN(c).toLowerCase(),c.toLowerCase().replace(/s$/,'')])if(q&&q.includes(w)&&w.length>2){cq=c;q=q.replace(w,'').trim()}}
 if(q.includes('dry fruit')){cq='Dried fruit';q=q.replace('dry fruits','').replace('dry fruit','').trim()}
 let L=F.filter(f=>(S.cat==='All'||f.c===S.cat)&&(!cq||f.c===cq||(cq==='Dried fruit'&&f.c==='Nuts & seeds'))&&(!q||(f.all+' '+f.c+' '+f.b+' '+f.who.join(' ')).toLowerCase().includes(q)));
 if(nk)L=L.filter(f=>perServ(f,nk)>0);
 if(ol==='season')L=L.filter(f=>inSeason(f));if(ol==='cheap')L=L.filter(f=>tier(f)===1);if(S.safe)L=L.filter(f=>!blocked(f));
 const sorts={az:(a,b)=>nm(a).localeCompare(nm(b)),kcal:(a,b)=>a.m[0]-b.m[0],protein:(a,b)=>perServ(b,'protein')-perServ(a,'protein'),fiber:(a,b)=>perServ(b,'fiber')-perServ(a,'fiber'),local:(a,b)=>localScore(b)-localScore(a)||nm(a).localeCompare(nm(b))};
 L.sort(nk?(a,b)=>perServ(b,nk)-perServ(a,nk):sorts[so]);
 $('#safe').setAttribute('aria-pressed',S.safe);
 $('#foodGrid').innerHTML=L.map(card).join('')||`<div class="empty"><b>${t('No foods match')}</b><p>${t('Try another word, a different category, or "All foods".')}</p></div>`;
 $('#foodCount').textContent=t('{a} of {b} foods',{a:L.length,b:F.length})+(nk?' · '+t('sorted by {n}',{n:nuN(NU.find(n=>n.k===nk))}):'');
}
function renderNut(){
 $('#nutChips').innerHTML=NU.map(n=>`<button aria-pressed="${S.nut===n.k}" data-nut="${n.k}">${esc(nuN(n))}</button>`).join('');
 const n=NU.find(x=>x.k===S.nut),need=N().n[n.k];
 const L=F.filter(f=>val(f,n.k)>0&&!blocked(f)).map(f=>{const v=perServ(f,n.k),pc=v/need*100;return{f,v,pc,score:pc*(tier(f)===1?1:tier(f)===2?.75:.45)*(inSeason(f)||f.st?1:.7)}}).filter(x=>x.pc>=3).sort((a,b)=>b.score-a.score).slice(0,15);
 $('#nutInfo').innerHTML=`<h3>${esc(nuN(n))}</h3><p>${esc(n.why)}</p>${enNote()}<span class="pill">${esc(t('You need about {v} a day',{v:fmt(need)+' '+UNIT(n.u)}))}</span>${n.k==='b12'?`<div class="warn">${esc(t('B12 comes only from animal foods. Vegans need a supplement or fortified foods.'))}</div>`:''}${n.k==='vd'?`<div class="warn">${esc(t('Food alone rarely covers vitamin D. Safe sun and, where advised, a supplement make the difference.'))}</div>`:''}`;
 const max=Math.max(...L.map(x=>x.pc),1);
 $('#nutList').innerHTML=L.map((x,i)=>`<button class="rank" data-f="${x.f.id}">${photo(x.f,'sm')}<span class="r1"><b>${i+1}. ${esc(nm(x.f))}</b><small>${esc(x.f.sv[1])}: ${fmt(x.v)} ${UNIT(n.u)} · ${esc(t('{p}% of your need',{p:Math.round(x.pc)}))}</small><span class="bar"><i style="width:${Math.min(100,x.pc/max*100).toFixed(0)}%"></i></span><span class="row4">${badges(x.f)}</span></span></button>`).join('');
}
function renderCmp(){
 const L=S.cmp.map(i=>byId[i]).filter(Boolean),per=S.per;
 const opts=F.filter(f=>!S.cmp.includes(f.id)).sort((a,b)=>nm(a).localeCompare(nm(b))).map(f=>`<option value="${f.id}">${esc(nm(f))}</option>`).join('');
 let html=`<p class="note">${t('Quick comparisons')}</p><div class="chips pre">${PRESETS.map(([a,b])=>`<button data-pre="${a},${b}" aria-pressed="${S.cmp.join()===a+','+b}">${esc(nm(byId[a]))} · ${esc(nm(byId[b]))}</button>`).join('')}</div>
 <select id="cmpAdd" aria-label="${esc(t('Add a food to compare'))}" ${L.length>=3?'disabled':''}><option value="">${esc(L.length>=3?t('Up to 3 foods'):t('Add a food to compare…'))}</option>${opts}</select>`;
 if(L.length<2){$('#ex-cmp').innerHTML=html+`<div class="empty"><b>${t('Compare foods side by side')}</b><p>${t('Pick two or three foods, or tap a quick comparison above.')}</p><div class="row" style="justify-content:center">${L.map(f=>mini(f,`<span class="x2" data-unc="${f.id}" aria-label="${esc(t('Remove'))}">×</span>`)).join('')}</div></div>`;return}
 const mul=f=>per==='serv'?f.sv[0]/100:1,nd=N().n;
 html+=`<div class="seg" role="group" style="margin:12px 0"><button aria-pressed="${per==='serv'}" data-per="serv">${t('Per serving')}</button><button aria-pressed="${per==='100'}" data-per="100">${t('Per 100 g')}</button></div>`;
 if(L.length===2){
  const [A,B]=L,rows=[['protein',NU[0]],['fiber',NU[1]],...MICRO.map(n=>[n.k,n])];
  html+=`<div class="mir"><div class="mirH"><button class="cmpH" data-f="${A.id}">${photo(A,'sm')}<b>${esc(nm(A))}</b><small>${esc(per==='serv'?A.sv[1]:'100 g')}</small></button><button class="x2" data-unc="${A.id}" aria-label="${esc(t('Remove'))}">×</button><span class="vs">vs</span><button class="cmpH" data-f="${B.id}">${photo(B,'sm')}<b>${esc(nm(B))}</b><small>${esc(per==='serv'?B.sv[1]:'100 g')}</small></button><button class="x2 r" data-unc="${B.id}" aria-label="${esc(t('Remove'))}">×</button></div>
  <div class="mirR kc"><em>${Math.round(A.m[0]*mul(A))}</em><span>${t('Calories')}</span><em>${Math.round(B.m[0]*mul(B))}</em></div>
  ${rows.map(([k,n])=>{const a=val(A,k)*mul(A),b=val(B,k)*mul(B);if(!a&&!b)return'';const pa=a/nd[k]*100,pb=b/nd[k]*100,mx=Math.max(pa,pb,1);
   return`<div class="mirR"><em>${a?fmt(a):'–'}</em><span class="mb l"><i style="width:${(pa/mx*100).toFixed(0)}%"></i></span><span class="lab">${esc(nuN(n))}<small>${UNIT(n.u)} · ${t('% of your need')}: ${Math.round(pa)} / ${Math.round(pb)}</small></span><span class="mb"><i style="width:${(pb/mx*100).toFixed(0)}%"></i></span><em>${b?fmt(b):'–'}</em></div>`}).join('')}
  <div class="mirF">${[A,B].map(f=>`<div><span class="pill t${tier(f)}">${TS(tier(f))}</span> <span class="pill ${inSeason(f)?'t1':''}">${inSeason(f)?t('In season'):f.st?t('Stored / dried'):t('Out of season')}</span> <span class="pill ev">${EVN(f.ev)}</span></div>`).join('')}</div></div>
  <p class="note">${t('Each food has its strengths: use the bars to see which covers more of your needs, not which is "good" or "bad".')}</p>`;
 }else{
  const rows=[['kcal',t('Calories'),'kcal'],['protein',nuN(NU[0]),'g'],['carbs',t('Carbs'),'g'],['fat',t('Fat'),'g'],['fiber',nuN(NU[1]),'g'],...MICRO.map(n=>[n.k,nuN(n),n.u])];
  html+=`<div class="scroll"><table class="cmp"><thead><tr><th></th>${L.map(f=>`<th><button class="cmpH" data-f="${f.id}">${photo(f,'sm')}<b>${esc(nm(f))}</b></button><button class="x2" data-unc="${f.id}" aria-label="${esc(t('Remove'))}">×</button></th>`).join('')}</tr></thead><tbody>
  ${rows.map(([k,n,u])=>{const vs=L.map(f=>val(f,k)*mul(f));const mx=Math.max(...vs);return`<tr><td>${esc(n)}</td>${vs.map(v=>`<td class="${!['kcal','fat','carbs'].includes(k)&&v===mx&&v>0?'best':''}">${v?fmt(v)+' '+UNIT(u):'–'}</td>`).join('')}</tr>`}).join('')}
  <tr><td>${t('Price here')}</td>${L.map(f=>`<td><span class="pill t${tier(f)}">${TS(tier(f))}</span></td>`).join('')}</tr>
  <tr><td>${t('In season now')}</td>${L.map(f=>`<td>${inSeason(f)?t('Yes'):f.st?t('Stored / dried'):t('No')}</td>`).join('')}</tr></tbody></table></div>`;
 }
 $('#ex-cmp').innerHTML=html;
}
function renderCal(){
 const m=S.calM,fresh=F.filter(f=>(f.c==='Fruit'||f.c==='Vegetables')&&inSeason(f,m)).sort((a,b)=>tier(a)-tier(b));
 const peakStart=fresh.filter(f=>!inSeason(f,((m+10)%12)+1)),pantry=F.filter(f=>f.st&&!inSeason(f,m)&&tier(f)===1&&!['Spices & herbs'].includes(f.c)).sort((a,b)=>localScore(b)-localScore(a)).slice(0,16);
 $('#ex-cal').innerHTML=`<p class="sub">${esc(t('Harvest calendar for {r}. Tap a month.',{r:regN(S.reg)}))}</p>
 <div class="mons">${MON.map((x,i)=>`<button aria-pressed="${m===i+1}" data-calm="${i+1}" class="${i+1===new Date().getMonth()+1?'now':''}">${esc(monN(i))}</button>`).join('')}</div>
 <div class="sec"><h2>${esc(t('Fresh harvest in {m}',{m:monN(m-1)}))}</h2><p class="sub">${t('Fruit and vegetables in their main local season: freshest and usually cheapest.')}</p></div>
 ${['Fruit','Vegetables'].map(c=>{const L=fresh.filter(f=>f.c===c);return L.length?`<h4 class="lh">${esc(catN(c))} (${L.length})</h4><div class="grid">${L.map(f=>card(f).replace('</b>',`</b>${peakStart.includes(f)?`<span class="pill t2">${t('New this month')}</span>`:''}`)).join('')}</div>`:''}).join('')||`<p class="note">${t('No harvest data for this month.')}</p>`}
 <div class="sec"><h2>${t('Pantry staples all year')}</h2><p class="sub">${t('Dried, stored or always available; general availability, not a harvest season.')}</p></div>
 <div class="row">${pantry.map(f=>mini(f)).join('')}</div>`;
}

/* ============ FOOD DETAIL ============ */
function openFood(id){
 const f=byId[id];if(!f)return;const changed=S.open!==id;S.open=id;if(changed)$('#sheet').scrollTop=0;
 if(!S.seen.includes(id)){S.seen.push(id);if(S.seen.length>200)S.seen.shift();ls.set('seen',S.seen)}else if(changed){S.seen=S.seen.filter(x=>x!==id);S.seen.push(id);ls.set('seen',S.seen)}
 const nd=N(),mul=S.per==='serv'?f.sv[0]/100:1,pw=personalWarn(f),bl=blocked(f),inPlate=plate()[id];
 const rows=NU.map(n=>{const v=val(f,n.k)*mul;return{n,v,pc:nd.n[n.k]?v/nd.n[n.k]*100:0}}).filter(r=>r.v>0).sort((a,b)=>b.pc-a.pc);
 const months=MON.map((_,i)=>inSeason(f,i+1)),pr=pairs(f),sw=swaps(f);
 const status=inSeason(f)?t('In peak season near you'):f.st?t('Available dried or stored all year'):f.s.length?t('Out of season now'):t('Available all year');
 $('#sheetBody').innerHTML=`
 <div class="shTop"><button class="x" id="closeSheet" aria-label="${esc(t('Back'))}"><span class="arw">←</span></button><span class="pill">${esc(catN(f.c))}</span></div>
 <div class="dPh">${photo(f,'hp')}</div>
 <div class="phBar">${credit(f)}<button class="link" data-another="${f.id}">${esc(t(PH[f.id]?.alt?'Try another photo':'Wrong photo? Try another'))}</button></div>
 <h2 class="dH">${esc(nm(f))}</h2>
 <p class="names">${subNames(f).join(' · ')}</p>
 <div class="row4"><span class="pill ${inSeason(f)?'t1':''}">${esc(status)}</span><span class="pill t${tier(f)}">${TS(tier(f))}</span><button class="pill ev" data-evx>${EVN(f.ev)} ⓘ</button></div>
 <p class="evx" hidden>${EVX[f.ev]} Research summaries are written in plain words from published studies.</p>
 ${bl?`<div class="warn">${esc(bl)}</div>`:''}
 <p class="lead">${esc(f.b)}</p>${enNote()}
 <div class="acts"><button class="btn" data-addplate="${id}">${inPlate?esc(t("On today's plate ({n})",{n:inPlate})):esc(t('+ Add to my plate'))}</button><button class="btn alt" id="listBtn">${esc(S.list.includes(id)?t('On list ✓'):t('+ List'))}</button><button class="btn alt" data-cmp="${id}">${esc(S.cmp.includes(id)?t('Comparing ✓'):t('Compare'))}</button></div>
 <div class="seg" role="group"><button aria-pressed="${S.per==='serv'}" data-per="serv">${esc(f.sv[1])} (${f.sv[0]} g)</button><button aria-pressed="${S.per==='100'}" data-per="100">${t('Per 100 g')}</button></div>
 <div class="macros">${[[t('kcal'),Math.round(f.m[0]*mul)],[nuN(NU[0]),fmt(f.m[1]*mul)+' g'],[t('Carbs'),fmt(f.m[2]*mul)+' g'],[t('Fat'),fmt(f.m[3]*mul)+' g'],[nuN(NU[1]),fmt(f.m[4]*mul)+' g']].map(([l,v])=>`<div><b>${v}</b><span>${esc(l)}</span></div>`).join('')}</div>
 <div class="card"><h3>${t('Vitamins & minerals')}</h3><p class="note">${esc(t(S.per==='serv'?'Share of your daily need in one serving.':'Share of your daily need in 100 g.'))}</p>
  ${rows.slice(0,12).map(r=>`<div class="nl"><span>${esc(nuN(r.n))}</span><span class="bar"><i style="width:${Math.min(100,r.pc).toFixed(0)}%"></i></span><em>${fmt(r.v)} ${UNIT(r.n.u)} · ${Math.round(r.pc)}%</em></div>`).join('')}
  ${f.na?`<p class="note">${esc(t('Sodium'))}: ${Math.round(f.na*mul)} mg</p>`:''}${f.ap?`<p class="note">${esc(t('Values are approximate: no USDA entry for this food.'))}</p>`:''}</div>
 ${pw.map(w=>`<div class="warn">${esc(w)}</div>`).join('')}
 ${pr.length?`<div class="card"><h3>${t('Pairs best with')}</h3><p class="note">${t('Food science for absorbing more.')}</p>${pr.map(o=>`<div class="pair">${o.g?mini(o.g):`<span class="tipdot">${t('Tip')}</span>`}<p>${esc(o.why)}</p></div>`).join('')}</div>`:''}
 <div class="card"><h3>${t('Pick, store & prepare')}</h3>${[[t('How to pick'),f.pick],[t('How to store'),f.store],[t('Prep tip'),f.prep]].filter(x=>x[1]).map(([h,s])=>`<div class="gde"><b>${esc(h)}</b><p>${esc(s)}</p></div>`).join('')}</div>
 <div class="card"><h3>${t('What the research says')}</h3><p>${esc(f.res)}</p>
  <p class="note src">${t('Sources')}: <a href="https://fdc.nal.usda.gov/food-search?query=${encodeURIComponent(f.n.replace(/\(.*\)/,''))}" target="_blank" rel="noopener">USDA FoodData Central</a> · <a href="https://ods.od.nih.gov/factsheets/list-all/" target="_blank" rel="noopener">NIH Office of Dietary Supplements</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(f.n.replace(/\(.*\)/,'')+' health')}" target="_blank" rel="noopener">PubMed</a></p></div>
 <div class="card"><h3>${t('Best for')}</h3><div class="row4">${f.who.map(w=>`<span class="pill">${esc(w)}</span>`).join('')}</div>${f.cau?`<h3 style="margin-top:14px">${t('Take care')}</h3><p>${esc(f.cau)}</p>`:''}</div>
 <div class="card"><h3>${t("When it's fresh near you")}</h3><p class="note">${esc(status)} · ${esc(regN(S.reg))}</p>
  ${f.s.length||f.ty||(S.reg==='pk'&&PKS[f.id]&&PKS[f.id].length)?`<div class="cal">${MON.map((x,i)=>`<div class="${months[i]?'y':''} ${i+1===S.month?'now':''}" title="${esc(monN(i))}">${esc(LANG==='en'?MON[i][0]:['fr','es','de','pt'].includes(LANG)?monN(i).slice(0,3):String(i+1))}</div>`).join('')}</div>`:''}</div>
 ${sw.length?`<div class="card"><h3>${t('Similar foods')}</h3><p class="note">${t('Closest nutrition in the same group, available near you.')}</p><div class="row">${sw.map(x=>mini(x,`<span class="pill t${tier(x)}">${TS(tier(x))}</span>`)).join('')}</div></div>`:''}
 <div class="card"><h3>${t('Where it grows and what it costs')}</h3><p class="note">${t('Rough local market price tier. Real prices vary by city, season and year.')}</p>
  <div class="reg">${Object.keys(REG).map(k=>`<span class="${k===S.reg?'me':''}">${esc(regN(k))}${k===S.reg?' ('+t('you')+')':''}</span><span class="pill t${f.tiers[k]||3}">${TS(f.tiers[k]||3)}</span>`).join('')}</div></div>`;
 const sh=$('#sheet');if(!sh.classList.contains('on')){sh.classList.add('on');sh.scrollTop=0;document.body.style.overflow='hidden';setTimeout(()=>$('#closeSheet')?.focus(),60)}
}
function closeSheet(){$('#sheet').classList.remove('on');document.body.style.overflow='';S.open=null;renderAll()}

/* ============ MY PLATE ============ */
const GRPN={veg:'Vegetables',fruit:'Fruit',grain:'Whole grains',prot:'Protein',dairy:'Dairy',fat:'Healthy fats'};
function renderPlate(){
 const nd=N(),p=plate(),tt=totals(p),items=Object.entries(p),gc=groupCounts(p);
 const hit=MICRO.filter(n=>tt[n.k]>=nd.n[n.k]).length,streak=plateStreak();
 const groupsHit=Object.keys(PLATE_T).filter(k=>gc[k]>0),missing=Object.keys(PLATE_T).filter(k=>!gc[k]);
 const distinct=items.length,div=Math.min(100,Math.round(groupsHit.length/6*70+Math.min(distinct,10)*3));
 const q=S.plateQ.trim().toLowerCase();
 const res=q?F.filter(f=>f.all.includes(q)).slice(0,8):[];
 const recent=[...new Set(Object.keys(S.log).sort().reverse().flatMap(d=>Object.keys(S.log[d])))].filter(id=>!p[id]).slice(0,8).map(i=>byId[i]).filter(Boolean);
 const last7=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=dkey(d);return{k,d,on:!!(S.log[k]&&Object.keys(S.log[k]).length)}});
 const wk=last7.filter(x=>x.on);let insight='';
 if(wk.length>=2){const avg=MICRO.map(n=>({n,pc:wk.reduce((s,x)=>s+totals(S.log[x.k])[n.k]/nd.n[n.k]*100,0)/wk.length})).sort((a,b)=>a.pc-b.pc);insight=t('Lowest this week: {a} ({p}%). Best: {b}.',{a:nuN(avg[0].n),p:Math.round(avg[0].pc),b:nuN(avg[avg.length-1].n)})}
 const g=S.gap,cost=[1,2,3].map(x=>items.filter(([id])=>tier(byId[id])===x).length);
 $('#s-plate').innerHTML=`
 <h2 class="h2">${t('My plate today')}</h2>
 <p class="sub">${t('Tap the foods you ate. No calorie obsession: aim for colour, variety and balance.')}</p>
 <div class="card plateC"><div class="plateW">${plateSVG(gc)}<div class="plateL">${['veg','fruit','grain','prot','dairy','fat'].map(k=>`<div class="pg ${gc[k]?'on':''}"><i class="g-${k}"></i><span>${esc(t(GRPN[k]))}</span><em>${fmt(gc[k])}/${PLATE_T[k]}</em></div>`).join('')}</div></div>
  <p class="note">${t('Half your plate vegetables and fruit, a quarter whole grains, a quarter protein, plus dairy and a little healthy fat.')}</p>
  <div class="divr"><span>${t('Variety score')}</span><span class="bar full"><i style="width:${div}%"></i></span><b>${div}</b></div>
  ${missing.length&&items.length?`<p class="miss">${esc(t('Missing today'))}: ${missing.map(k=>`<span class="pill t2">${esc(t(GRPN[k]))}</span>`).join(' ')}</p>`:''}
  ${items.length?`<p class="note">${esc(t('Rough cost: {a} cheap, {b} moderate, {c} pricey items',{a:cost[0],b:cost[1],c:cost[2]}))}</p>`:''}</div>
 <div class="card"><div class="rings">${ring(tt.kcal/nd.kcal*100,t('Energy'),`${Math.round(tt.kcal)} / ${nd.kcal} ${t('kcal')}`,'var(--date)')}${ring(tt.protein/nd.n.protein*100,nuN(NU[0]),`${fmt(tt.protein)} / ${nd.n.protein} g`)}${ring(tt.fiber/nd.n.fiber*100,nuN(NU[1]),`${fmt(tt.fiber)} / ${nd.n.fiber} g`)}</div>
  <p class="score">${esc(t('{a} of {b} vitamins & minerals fully covered',{a:hit,b:MICRO.length}))}</p>
  ${MICRO.map(n=>{const pc=tt[n.k]/nd.n[n.k]*100;return`<div class="nl"><span>${esc(nuN(n))}</span><span class="bar ${pc>=100?'full':''}"><i style="width:${Math.min(100,pc).toFixed(0)}%"></i></span><em>${Math.round(pc)}%</em></div>`}).join('')}
  <button class="btn wide" id="gapBtn">${t('Close my gaps')}</button>
  ${g?`<div class="gapS"><p>${esc(t('Your lowest is {n} ({p}%). Best cheap local fix:',{n:nuN(g.low.n),p:Math.round(g.low.pc)}))}</p><div class="pair">${mini(g.f,`<span class="pill t${tier(g.f)}">${TS(tier(g.f))}</span>`)}<p>${esc(g.f.sv[1])}: ${fmt(perServ(g.f,g.low.n.k))} ${UNIT(g.low.n.u)} (${Math.round(perServ(g.f,g.low.n.k)/nd.n[g.low.n.k]*100)}%)</p></div><div class="row"><button class="btn" data-addplate="${g.f.id}">${t('+ Add it')}</button><button class="btn alt" id="gapNext">${t('Another idea')}</button></div></div>`:''}
 </div>
 <div class="card"><h3>${t('Add food')}</h3><input id="plateQ" type="search" placeholder="${esc(t('Search: daal, eggs, apple, palak…'))}" value="${esc(S.plateQ)}" aria-label="${esc(t('Add food'))}">
  <div class="addL">${res.map(f=>`<button class="addI" data-addplate="${f.id}">${photo(f,'sm')}<span><b>${esc(nm(f))}</b><small>${esc(f.sv[1])} · ${Math.round(perServ(f,'kcal'))} ${t('kcal')}</small></span><span class="plusB">+</span></button>`).join('')}</div>
  ${!q&&recent.length?`<p class="note">${t('Recent')}</p><div class="row">${recent.map(f=>`<button class="mini" data-addplate="${f.id}">${photo(f,'sm')}<span>${esc(nm(f))}</span><span class="plusB">+</span></button>`).join('')}</div>`:''}</div>
 <div class="card"><h3>${t('Eaten today')}</h3>${items.length?items.map(([id,s])=>{const f=byId[id];return f?`<div class="pl">${mini(f)}<span class="stp"><button data-step="${id}" data-d="-0.5" aria-label="−">−</button><b>${s}</b><button data-step="${id}" data-d="0.5" aria-label="+">+</button></span><small>${esc(f.sv[1])}</small></div>`:''}).join(''):`<p class="note">${t('Nothing yet. Add your breakfast to start.')}</p>`}</div>
 <div class="card"><h3>${t('This week')}</h3><div class="week">${last7.map(x=>`<div class="${x.on?'on':''} ${x.k===TODAY?'today':''}"><b>${esc(x.d.toLocaleDateString(LANG==='en'?'en':LANG,{weekday:'narrow'}))}</b></div>`).join('')}</div>
  <p class="sub" style="margin-top:8px">${esc(streak?t('{n}-day logging streak.',{n:streak}):t('Log something today to start a streak.'))} ${esc(insight)}</p></div>`;
}

/* ============ LEARN ============ */
function makeQuiz(practice){
 const R=seed((practice?String(Math.random()):TODAY)+S.reg),pk=a=>a[Math.floor(R()*a.length)];
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const Qs=[];const hasPh=F.filter(f=>photoUrl(f));
 if(hasPh.length>=8&&!S.photoErr){const f=pk(hasPh),others=shuffle(F.filter(x=>x.id!==f.id&&x.c===f.c)).slice(0,3);
  Qs.push({type:'photo',f,q:t('Which food is this?'),opts:shuffle([f,...others].map(nm)),a:nm(f),e:`${nm(f)}${f.ln[0]?` (${f.ln[0]})`:''}. ${f.b}`});}
 else{const f=pk(F.filter(x=>x.ln[0]&&x.ln[0]!==x.n)),others=shuffle(F.filter(x=>x.id!==f.id&&x.c===f.c)).slice(0,3);
  Qs.push({type:'name',q:t('Which food is called "{a}" in Urdu/Hindi and "{b}" in Arabic?',{a:f.ln[0],b:f.ln[1]}),opts:shuffle([f,...others].map(nm)),a:nm(f),e:`"${f.ln[0]}" = ${nm(f)}. ${f.b}`,f});}
 const n=pk(MICRO.filter(x=>!['vd','b12','ve'].includes(x.k)));const pool=shuffle(F.filter(f=>perServ(f,n.k)>0&&f.c!=='Spices & herbs'));const three=[];for(const f of pool){if(three.every(x=>Math.abs(perServ(x,n.k)-perServ(f,n.k))/Math.max(perServ(x,n.k),perServ(f,n.k))>.35))three.push(f);if(three.length===3)break}
 const win=three.reduce((a,b)=>perServ(a,n.k)>perServ(b,n.k)?a:b);
 Qs.push({type:'cmp',q:t('Which gives the most {n} in one normal serving?',{n:nuN(n)}),opts:three.map(nm),a:nm(win),e:three.map(x=>`${nm(x)}: ${fmt(perServ(x,n.k))} ${UNIT(n.u)} (${x.sv[1]})`).join(' · '),f:win});
 const inS=F.filter(f=>inSeason(f)&&(f.c==='Fruit'||f.c==='Vegetables')),outS=F.filter(f=>!inSeason(f)&&(f.c==='Fruit'||f.c==='Vegetables')&&(f.s.length||(S.reg==='pk'&&PKS[f.id]))&&!f.st&&!f.ty);
 if(Math.floor(R()*2)===0&&inS.length&&outS.length>=2){const f=pk(inS),o=shuffle(outS).slice(0,2);Qs.push({type:'season',q:t('Which of these is in season in {r} in {m}?',{r:regN(S.reg),m:monN(S.month-1)}),opts:shuffle([f,...o].map(nm)),a:nm(f),e:t('{a} is in season now, so it is usually fresher and cheaper.',{a:nm(f)}),f})}
 else{const m=pk(MYTHS);Qs.push({type:'myth',q:`${t('Myth or fact?')} "${m.q}"`,opts:[t('Fact'),t('Myth')],a:m.a==='Fact'?t('Fact'):t('Myth'),e:`${m.a}. ${m.e}`})}
 return{Qs,i:0,score:0,picked:null,practice};
}
function quizHTML(){
 const z=S.qz,q=S.quiz;
 if(!z){const done=q.last===TODAY;return`<div class="card quiz"><div class="row sb"><h3>${t('Daily food quiz')}</h3><span class="pill t1">${esc(t('{n}-day streak',{n:q.streak||0}))}</span></div><p class="sub">${esc(done?t("Today's score: {s}/3. Come back tomorrow to keep your streak.",{s:q.today}):t('Three quick questions with real food. Takes 30 seconds.'))}</p><div class="row"><button class="btn" id="qStart">${esc(done?t('Practice round'):t("Start today's quiz"))}</button></div><p class="note">${esc(t('Best {b}/3 · {c} correct answers so far',{b:q.best||0,c:q.correct||0}))}</p></div>`}
 if(z.i>=z.Qs.length)return`<div class="card quiz"><h3>${esc(t(z.score===3?'Perfect score!':z.score===2?'Great job!':'Nice try!'))}</h3><p class="big-n">${z.score}/3</p><p class="sub">${esc(z.practice?t('Practice round (streak unchanged).'):t('{n}-day streak',{n:q.streak}))}</p><div class="row"><button class="btn alt" id="qDone">${t('Close')}</button><button class="btn" id="qPractice">${t('Practice again')}</button></div></div>`;
 const Q=z.Qs[z.i],ans=z.picked;
 return`<div class="card quiz"><div class="row sb"><span class="pill">${esc(t('Question {i} of 3',{i:z.i+1}))}</span><span class="tag">${esc(t('Score {s}',{s:z.score}))}</span></div>
 ${Q.type==='photo'?`<div class="qph">${photo(Q.f,'hp zoom').replace(/<span class="phl">.*?<\/span>/,'')}</div>`:''}
 <h3 class="qq">${esc(Q.q)}</h3>
 <div class="qopts">${Q.opts.map(o=>`<button class="qo ${ans?(o===Q.a?'ok':o===ans?'bad':''):''}" data-qa="${esc(o)}" ${ans?'disabled':''}>${esc(o)}</button>`).join('')}</div>
 ${ans?`<div class="qe ${ans===Q.a?'ok':'bad'}"><b>${t(ans===Q.a?'Correct!':'Not quite.')}</b> ${esc(Q.e)}</div>${Q.f?`<button class="link" data-f="${Q.f.id}">${esc(t('Learn more about {x}',{x:nm(Q.f)}))} →</button>`:''}<button class="btn wide" id="qNext">${t(z.i<2?'Next question':'See score')}</button>`:''}</div>`;
}
function badgesList(){
 const nd=N(),logs=Object.values(S.log),q=S.quiz;
 const inSeasonLogged=new Set(logs.flatMap(l=>Object.keys(l)).filter(id=>byId[id]&&inSeason(byId[id])));
 const anyDay=fn=>logs.some(l=>fn(totals(l)));
 return[['First quiz',q.total>=1,'Finish a daily quiz'],['Week of wisdom',(q.streak||0)>=7,'7-day quiz streak'],['Market scout',S.seen.length>=25,`25 foods (${Math.min(S.seen.length,25)}/25)`],
  ['Seasonal sage',inSeasonLogged.size>=5,`5 in-season foods (${Math.min(inSeasonLogged.size,5)}/5)`],['Iron seeker',anyDay(x=>x.fe>=nd.n.fe),'100% iron in a day'],
  ['Full plate',anyDay(x=>MICRO.filter(n=>x[n.k]>=nd.n[n.k]).length>=10),'10 vitamins & minerals in a day'],['Myth buster',S.flipped.length>=MYTHS.length,`${S.flipped.length}/${MYTHS.length}`]];
}
function renderLearn(){
 const bl=badgesList();
 $('#s-learn').innerHTML=`<h2 class="h2">${t('Learn & play')}</h2>
 <div id="quizBox">${quizHTML()}</div>
 <div class="card"><h3>${t('Badges')}</h3><div class="badges">${bl.map(([n,on,how])=>`<div class="bdg ${on?'on':''}"><span class="medal" aria-hidden="true"></span><b>${esc(t(n))}</b><small>${esc(on?t('Earned'):t(how))}</small></div>`).join('')}</div></div>
 <div class="sec"><h2>${t('Myth or fact?')}</h2><p class="sub">${t('Tap a card to flip it and see what the evidence says.')}</p>${enNote()}</div>
 <div class="hs">${MYTHS.map((m,i)=>`<button class="flip ${S.flipped.includes(i)?'done':''}" data-flip="${i}"><span class="fr"><span class="pill ev">${t('Myth or fact?')}</span><b>${esc(m.q)}</b><small>${t('Tap to reveal')}</small></span><span class="bk"><span class="pill ${m.a==='Fact'?'t1':'t3'}">${esc(t(m.a))}</span><small>${esc(m.e)}</small><span class="pill ev">${EVN(m.ev)}</span></span></button>`).join('')}</div>
 <div class="sec"><h2>${t('Smart food pairings')}</h2><p class="sub">${t('Eat these together to absorb more.')}</p></div>
 ${SYN.map(s=>`<div class="card syn"><h3>${esc(s.t)}</h3><div class="row">${s.ids.map(i=>mini(byId[i])).join('<span class="plus">+</span>')}</div><p>${esc(s.e)}</p></div>`).join('')}
 <div class="sec"><h2>${t('Soak & sprout timers')}</h2><p class="sub">${t('Soaking softens legumes, nuts and grains and shortens cooking. Timers keep running if you close the app.')}</p></div>
 <div class="card" id="soakBox">${soakHTML()}</div>
 <div class="sec"><h2>${t('Starter diets')}</h2><p class="sub">${esc(t('Traditional eating patterns with good research, adapted to {r}.',{r:regN(S.reg)}))}</p></div>
 <div id="planList">${plansHTML()}</div>
 <div class="sec"><h2>${t('What matters at each life stage')}</h2></div>
 ${STAGES.map(s=>`<details><summary>${esc(s.n)}</summary><p class="note">${esc(s.t)}</p><ul>${s.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${s.c?`<div class="warn">${esc(s.c)}</div>`:''}</details>`).join('')}
 <div class="sec"><h2>${t('Nutrient guide')}</h2></div>
 ${NU.map(n=>{const top=F.filter(f=>!blocked(f)&&perServ(f,n.k)>0&&f.c!=='Spices & herbs').sort((a,b)=>perServ(b,n.k)*(4-tier(b))-perServ(a,n.k)*(4-tier(a))).slice(0,3);return`<details><summary>${esc(nuN(n))}</summary><p>${esc(n.why)}</p><div class="row">${top.map(f=>mini(f)).join('')}</div><p></p></details>`}).join('')}
 <details><summary>${t('How we grade evidence')}</summary><ul>${Object.values(EVX).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
}
function soakHTML(){
 const now=Date.now();
 return SOAK.map(s=>{const f=byId[s.id],end=S.timers[s.id];const left=end?end-now:0;
  const st=end?(left<=0?`<span class="pill t1">${t('Ready!')}</span>`:`<span class="pill t2">${Math.floor(left/3600000)}h ${Math.ceil(left%3600000/60000)}m</span>`):'';
  return`<div class="soak">${mini(f)}<span class="sk"><small>${esc(s.t)}</small>${st}</span>${end?`<button class="btn alt sm" data-soakx="${s.id}">${t(left<=0?'Done':'Stop')}</button>`:`<button class="btn sm" data-soak="${s.id}">${t('Start')} ${s.h<1?Math.round(s.h*60)+'m':s.h+'h'}</button>`}</div>`}).join('');
}
function plansHTML(){
 const nd=N(),grp=x=>x.sg||x.c;
 const pickL=opts=>opts.map(i=>byId[i]).filter(f=>f&&!blocked(f)).sort((a,b)=>localScore(b)-localScore(a))[0];
 const swapFor=f=>tier(f)<3?null:F.filter(x=>grp(x)===grp(f)&&x.id!==f.id&&tier(x)===1&&!blocked(x)&&avail(x)).sort((a,b)=>localScore(b)-localScore(a))[0]||null;
 return PLANS.map(pl=>{let kcal=0,prot=0,fib=0;
  const meals=Object.entries(pl.d).map(([meal,items])=>`<div class="meal"><h4>${esc(t(meal))}</h4><div class="mi">${items.map(opts=>{let f=pickL(opts);if(!f){const o=byId[opts[0]];f=F.find(x=>grp(x)===grp(o)&&!blocked(x)&&tier(x)<3)}if(!f)return'';const sw=swapFor(f),u=sw||f;kcal+=perServ(u,'kcal');prot+=perServ(u,'protein');fib+=perServ(u,'fiber');
   return mini(u)+(sw?`<span class="swap">${esc(t('local swap for {x}',{x:nm(f)}))}</span>`:tier(f)===3?`<span class="swap">${t('pricey here, optional')}</span>`:'')}).join('')}</div></div>`).join('');
  return`<details><summary>${esc(pl.n)} <span class="pill ev">${EVN(pl.ev)}</span></summary><p class="note">${esc(pl.o)}</p><p>${esc(pl.idea)}</p><h4>${t('Simple rules')}</h4><ul>${pl.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>${t('A sample day')}</h4>${meals}
  <p class="note">${esc(t('Core foods: about {k} kcal, {p} g protein, {f} g fibre.',{k:Math.round(kcal),p:Math.round(prot),f:Math.round(fib)}))}</p><p class="note"><b>${t('Research')}:</b> ${esc(pl.r)}</p></details>`}).join('');
}

/* ============ ME ============ */
const CONDS=[['diab','Diabetes'],['bp','High blood pressure'],['kid','Kidney disease'],['anem','Anaemia / low iron'],['chol','High cholesterol'],['thin','Blood thinners (e.g. warfarin)']];
const ALLS=[['nut','Nuts'],['dairy','Dairy'],['egg','Eggs'],['fish','Fish'],['sesame','Sesame'],['soy','Soy'],['gluten','Gluten']];
function langSelect(id){return`<select id="${id}" aria-label="Language">${LANGS.map(([k,n])=>`<option value="${k}" ${k===LANG?'selected':''}>${esc(n)}</option>`).join('')}</select>`}
function renderMe(){
 const p=prof(),r=needs(p),bmi=r.bmi;
 const cat=+p.age<18?'For under-18s BMI is read on age charts; ask your health worker.':bmi<18.5?'Below the healthy range.':bmi<25?'In the healthy range.':bmi<30?'Above the healthy range (overweight).':'Well above the healthy range (obesity).';
 const L=S.list.map(i=>byId[i]).filter(Boolean),groups={};L.forEach(f=>(groups[SECT[f.c]]=groups[SECT[f.c]]||[]).push(f));
 const cnt=[1,2,3].map(x=>L.filter(f=>tier(f)===x).length);
 $('#meDyn').innerHTML=`
 <div class="card"><h3>${t(S.prof?'Your numbers':'Example numbers (no profile yet)')}</h3>
  <div class="stats"><div><b>${bmi.toFixed(1)}</b><span>BMI</span></div><div><b>${r.bmr.toLocaleString()}</b><span>${t('kcal at rest')}</span></div><div><b>${r.kcal.toLocaleString()}</b><span>${t('kcal per day')}</span></div></div>
  <p class="note">${esc(t(cat))}</p>
  ${NU.map(n=>`<div class="nl two"><span>${esc(nuN(n))}</span><em>${fmt(r.n[n.k])} ${UNIT(n.u)}</em></div>`).join('')}</div>
 <div class="card"><div class="row sb"><h3>${t('Market list')}</h3>${L.length?`<span class="tag">${L.length}</span>`:''}</div>
  ${L.length?Object.entries(groups).map(([g,fs])=>`<h4 class="lh">${esc(t(g))}</h4>${fs.map(f=>`<div class="li">${mini(f)}<span class="pill t${tier(f)}">${TS(tier(f))}</span><button class="x sm" data-rm="${f.id}" aria-label="${esc(t('Remove'))}">×</button></div>`).join('')}`).join('')+
  `<p class="note">${esc(t('Rough cost: {a} cheap, {b} moderate, {c} pricey items',{a:cnt[0],b:cnt[1],c:cnt[2]}))}</p><div class="row"><button class="btn" id="shareList">${t('Share list')}</button><button class="btn alt" id="clearList">${t('Clear')}</button></div>`
  :`<p class="note">${t('Tap "+ List" on any food page. Items are grouped by market section.')}</p>`}</div>
 <div class="card"><h3>${t('Settings')}</h3>
  <div class="setr"><span><b>${t('Language')}</b><small>${t('Food names and menus')}</small></span>${langSelect('langSel')}</div>
  <div class="setr"><span><b>${t('Larger text')}</b><small>${t('Easier reading')}</small></span><button class="tgl" id="bigT" role="switch" aria-checked="${S.big}" aria-label="${esc(t('Larger text'))}"><i></i></button></div>
  <div class="setr"><span><b>${t('Region & month')}</b><small>${esc(regN(S.reg))} · ${esc(monN(S.month-1))}</small></span><button class="btn alt sm" data-loc>${t('Change')}</button></div>
  <div class="setr"><span><b>${t('Photos for offline')}</b><small>${esc(Object.keys(BUNDLED).length?t('{n} photos built into the app',{n:Object.keys(BUNDLED).length}):t('Download all food photos now (use Wi-Fi)'))}</small></span><button class="btn alt sm" id="offBtn">${t('Save')}</button></div>
  <div class="setr"><span><b>${t('Clear my data')}</b><small>${t('Delete profile, plate, list and progress from this phone')}</small></span><button class="btn alt sm danger" id="wipe">${t('Clear')}</button></div>
 </div>
 <div class="card disc"><h3>${t('Not medical advice')}</h3><p>${t('General food education only. If you are pregnant, have a health condition or take medicines, check big diet changes with your doctor or a dietitian.')}</p>
  <p class="note">Nutrients: USDA FoodData Central (approx. per 100 g). Daily needs: US National Academies (NIH ODS). Prices: rough tiers, not live prices. Photos: Wikimedia Commons, each under its own free licence. Your data stays on this phone.</p></div>`;
}
function fillForm(){
 const p=prof();
 $('#pCond').innerHTML=CONDS.map(([k,n])=>`<label class="ck"><input type="checkbox" value="${k}" ${p.cond.includes(k)?'checked':''}><span>${esc(t(n))}</span></label>`).join('');
 $('#pAll').innerHTML=ALLS.map(([k,n])=>`<label class="ck"><input type="checkbox" value="${k}" ${p.all.includes(k)?'checked':''}><span>${esc(t(n))}</span></label>`).join('');
 if(!S.prof)return;
 $('#pName').value=p.name||'';$('#pAge').value=p.age;$('#pSex').value=p.sex;$('#pW').value=p.weight;$('#pH').value=p.height;$('#pAct').value=p.act;$('#pStage').value=p.stage;$('#pDiet').value=p.diet;
}
function shareText(txt){
 if(APP){try{window.HPAndroid.share(txt);return}catch(e){}}
 if(navigator.share){navigator.share({title:'Harvest Plate',text:txt}).catch(()=>{});return}
 try{navigator.clipboard.writeText(txt).then(()=>toast(t('List copied')),()=>toast(t('Sharing not allowed here')))}catch(e){toast(t('Sharing not allowed here'))}
}
function confirmBox(msg,yes,onYes){
 const d=$('#cfm');d.querySelector('p').textContent=msg;d.querySelector('#cfmY').textContent=yes;d.querySelector('#cfmN').textContent=t('Cancel');d.classList.add('on');d._yes=onYes;setTimeout(()=>d.querySelector('#cfmN').focus(),50);
}

/* ============ ONBOARDING ============ */
function renderOnb(){
 const o=$('#onb');if(S.onb<0){o.classList.remove('on');return}
 o.classList.add('on');const i=S.onb;
 const steps=[
  {h:'Welcome to Harvest Plate',p:'Discover natural foods near you: what is in season, what it costs, and what it does for your body.',x:`<label>${t('Language')}</label>${langSelect('onbLang')}`},
  {h:'Seasonal and local',p:'We pick foods that are in season and usually cheap in your region. Choose your region:',x:`<select id="onbReg" aria-label="Region">${Object.keys(REG).map(k=>`<option value="${k}" ${k===S.reg?'selected':''}>${esc(regN(k))}</option>`).join('')}</select>`},
  {h:'Made for you',p:'Add your age, weight and health needs in "Me" for personal targets and safety notes. Everything stays on your phone.',x:''}];
 const s=steps[i],fs=foodOfDay();
 o.innerHTML=`<div class="onbC"><div class="onbPh">${fs?photo(fs,'hp'):''}</div><div class="onbB"><div class="dots">${steps.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><h2>${esc(t(s.h))}</h2><p>${esc(t(s.p))}</p>${s.x}
  <div class="row sb" style="margin-top:18px"><button class="link" id="onbSkip">${t('Skip')}</button><button class="btn" id="onbNext">${esc(t(i<2?'Next':'Get started'))}</button></div></div></div>`;
}
function endOnb(goMe){S.onb=-1;ls.set('onb',1);renderOnb();if(goMe)go('me');else renderAll()}

/* ============ LOCATION UI / NAV ============ */
function renderLoc(){$('#locBtn').textContent=`${regN(S.reg).split(/[ ,&،、]/)[0]} · ${monN(S.month-1)}`}
function openLoc(){
 $('#selReg').innerHTML=Object.keys(REG).map(k=>`<option value="${k}" ${k===S.reg?'selected':''}>${esc(regN(k))}</option>`).join('');
 $('#selMon').innerHTML=MON.map((m,i)=>`<option value="${i+1}" ${i+1===S.month?'selected':''}>${esc(monN(i))}</option>`).join('');
 $('#locHow').textContent=t(S.how);$('#locDlg').classList.add('on');setTimeout(()=>$('#selReg').focus(),50);
}
const TABS=[['home','Home','M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z'],['explore','Explore','M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5'],['plate','My plate','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],['learn','Learn','M2 8l10-5 10 5-10 5zM6 10v5c3 3 9 3 12 0v-5'],['me','Me','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6']];
function renderTabs(){$('#tabs').innerHTML=TABS.map(([k,n,d])=>`<button data-tab="${k}" ${S.tab===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>${esc(t(n))}</button>`).join('')}
function go(x){S.tab=x;$$('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+x));renderTabs();window.scrollTo(0,0);renderAll()}
function renderAll(){renderLoc();document.documentElement.classList.toggle('bigtext',S.big);({home:renderHome,explore:renderExplore,plate:renderPlate,learn:renderLearn,me:renderMe})[S.tab]();if(S.open)openFood(S.open)}
function setLang(l){LANG=l;ls.set('lang',l);applyLang();renderTabs();fillForm();renderAll();if(S.onb>=0)renderOnb()}

/* ============ EVENTS ============ */
document.addEventListener('click',async e=>{
 const el=e.target.closest('button,[data-f]');if(!el)return;const d=el.dataset;
 if(d.unc){S.cmp=S.cmp.filter(x=>x!==d.unc);ls.set('cmp',S.cmp);renderExplore();return}
 if(d.pre){S.cmp=d.pre.split(',');ls.set('cmp',S.cmp);renderExplore();return}
 if(d.calm){S.calM=+d.calm;renderCal();return}
 if(d.per){S.per=d.per;if(S.open)openFood(S.open);else renderCmp();return}
 if(d.addplate){setPlate(d.addplate,(plate()[d.addplate]||0)+1);S.gap=null;toast(t('Added {x} to today\'s plate',{x:nm(byId[d.addplate])}));if(S.open)openFood(S.open);if(S.tab==='plate')renderPlate();return}
 if(d.another){anotherPhoto(byId[d.another]);return}
 if(d.cmp){S.cmp=S.cmp.includes(d.cmp)?S.cmp.filter(x=>x!==d.cmp):[...S.cmp,d.cmp].slice(-3);ls.set('cmp',S.cmp);if(S.cmp.includes(d.cmp)&&S.cmp.length>=2)toast(t('Open Explore → Compare to see them side by side'));openFood(S.open);return}
 if('evx' in d){const p=$('.evx');p.hidden=!p.hidden;return}
 if(d.f){openFood(d.f);return}
 if(d.tab||d.go){if(S.open){$('#sheet').classList.remove('on');document.body.style.overflow='';S.open=null}go(d.tab||d.go);return}
 if(d.seg){S.seg=d.seg;renderExplore();return}
 if(d.cat){S.cat=d.cat;renderFoods();return}
 if(d.nut){S.nut=d.nut;renderNut();return}
 if(d.step){setPlate(d.step,(plate()[d.step]||0)+(+d.d));renderPlate();return}
 if(d.rm){S.list=S.list.filter(x=>x!==d.rm);ls.set('list',S.list);renderMe();return}
 if(d.flip){const i=+d.flip;el.classList.toggle('on');if(!S.flipped.includes(i)){S.flipped.push(i);ls.set('flipped',S.flipped)}return}
 if(d.soak){S.timers[d.soak]=Date.now()+SOAK.find(s=>s.id===d.soak).h*3600000;ls.set('timers',S.timers);$('#soakBox').innerHTML=soakHTML();return}
 if(d.soakx){delete S.timers[d.soakx];ls.set('timers',S.timers);$('#soakBox').innerHTML=soakHTML();return}
 if(d.qa){const z=S.qz;z.picked=d.qa;if(d.qa===z.Qs[z.i].a)z.score++;$('#quizBox').innerHTML=quizHTML();return}
 if('loc' in d){openLoc();return}
 switch(el.id){
  case'closeSheet':closeSheet();return;
  case'listBtn':{const id=S.open;S.list=S.list.includes(id)?S.list.filter(x=>x!==id):[...S.list,id];ls.set('list',S.list);openFood(id);return}
  case'locBtn':openLoc();return;
  case'locSave':S.reg=$('#selReg').value;S.month=+$('#selMon').value;S.calM=S.month;ls.set('reg',S.reg);S.how='You chose this region.';$('#locDlg').classList.remove('on');renderAll();return;
  case'locAuto':ls.set('reg',null);S.month=new Date().getMonth()+1;$('#locDlg').classList.remove('on');detect();return;
  case'safe':S.safe=!S.safe;renderFoods();return;
  case'gapBtn':S.gapSkip=[];S.gap=gapFood(totals(plate()),N(),Object.keys(plate()));renderPlate();return;
  case'gapNext':{S.gapSkip=[...(S.gapSkip||[]),S.gap.f.id];S.gap=gapFood(totals(plate()),N(),[...Object.keys(plate()),...S.gapSkip]);renderPlate();return}
  case'qStart':case'qPractice':S.qz=makeQuiz(el.id==='qPractice'||S.quiz.last===TODAY);$('#quizBox').innerHTML=quizHTML();return;
  case'qNext':{const z=S.qz;z.i++;z.picked=null;if(z.i>=3&&!z.practice){const q=S.quiz,y=new Date();y.setDate(y.getDate()-1);q.streak=q.last===dkey(y)?(q.streak||0)+1:1;q.last=TODAY;q.today=z.score;q.best=Math.max(q.best||0,z.score);q.total=(q.total||0)+1;q.correct=(q.correct||0)+z.score;ls.set('quiz',q)}else if(z.i>=3){S.quiz.correct=(S.quiz.correct||0)+z.score;ls.set('quiz',S.quiz)}renderLearn();return}
  case'qDone':S.qz=null;renderLearn();return;
  case'shareList':{const L=S.list.map(i=>byId[i]).filter(Boolean),g={};L.forEach(f=>(g[SECT[f.c]]=g[SECT[f.c]]||[]).push(f));shareText(t('Market list')+' (Harvest Plate)\n'+Object.entries(g).map(([k,fs])=>`\n${t(k)}:\n`+fs.map(f=>`- ${nm(f)}${f.ln[0]&&f.ln[0]!==nm(f)?` (${f.ln[0]})`:''}`).join('\n')).join('\n'));return}
  case'clearList':S.list=[];ls.set('list',S.list);renderMe();return;
  case'bigT':S.big=!S.big;ls.set('big',S.big);renderAll();return;
  case'offBtn':saveOffline(el);return;
  case'wipe':confirmBox(t('Delete your profile, plate log, list, quiz progress and settings from this phone? This cannot be undone.'),t('Delete my data'),()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('hp_')).forEach(k=>localStorage.removeItem(k))}catch(err){}location.reload()});return;
  case'cfmN':$('#cfm').classList.remove('on');return;
  case'cfmY':{const dd=$('#cfm');dd.classList.remove('on');dd._yes&&dd._yes();return}
  case'onbSkip':endOnb(false);return;
  case'onbNext':if(S.onb<2){S.onb++;renderOnb()}else endOnb(true);return;
 }
});
document.addEventListener('change',e=>{
 const id=e.target.id;
 if(id==='cmpAdd'&&e.target.value){S.cmp=[...S.cmp,e.target.value].slice(-3);ls.set('cmp',S.cmp);renderExplore()}
 if(id==='langSel'||id==='onbLang')setLang(e.target.value);
 if(id==='onbReg'){S.reg=e.target.value;ls.set('reg',S.reg);S.how='You chose this region.';renderAll();renderOnb()}
});
document.addEventListener('input',e=>{if(e.target.id==='plateQ'){S.plateQ=e.target.value;const pos=e.target.selectionStart;renderPlate();const x=$('#plateQ');x.focus();try{x.setSelectionRange(pos,pos)}catch(err){}}});
$('#locDlg').addEventListener('click',e=>{if(e.target.id==='locDlg')$('#locDlg').classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')window.__back()});
['input','change'].forEach(ev=>$('#q').addEventListener(ev,renderFoods));
$('#sort').addEventListener('change',renderFoods);$('#onlyLocal').addEventListener('change',renderFoods);
$('#pf').addEventListener('submit',e=>{e.preventDefault();
 const sex=$('#pSex').value;
 S.prof={name:$('#pName').value.trim().slice(0,30),age:+$('#pAge').value,sex,weight:+$('#pW').value,height:+$('#pH').value,act:$('#pAct').value,stage:sex==='f'?$('#pStage').value:'',
  cond:$$('#pCond input:checked').map(i=>i.value),diet:$('#pDiet').value,all:$$('#pAll input:checked').map(i=>i.value)};
 ls.set('prof',S.prof);toast(t('Profile saved. Targets and tips updated.'));renderMe();});
window.__back=()=>{if($('#cfm').classList.contains('on')){$('#cfm').classList.remove('on');return true}if($('#locDlg').classList.contains('on')){$('#locDlg').classList.remove('on');return true}if(S.open){closeSheet();return true}if(S.tab!=='home'){go('home');return true}return false};
setInterval(()=>{const b=$('#soakBox');if(b&&S.tab==='learn')b.innerHTML=soakHTML()},30000);

/* ============ START ============ */
function detect(){
 const saved=ls.get('reg',null);
 if(saved&&REG[saved]){S.reg=saved;S.how='You chose this region.'}else{S.reg=tzRegion();S.how='Guessed from your phone\'s time zone. Allow location for a better match.'}
 renderAll();
 if(!navigator.geolocation)return;
 try{navigator.geolocation.getCurrentPosition(pos=>{const{latitude:la,longitude:lo}=pos.coords;
  if(!ls.get('reg',null)){S.reg=geoRegion(la,lo);S.how='Detected from your location.'}
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la.toFixed(2)}&longitude=${lo.toFixed(2)}&current=temperature_2m`).then(r=>r.json()).then(j=>{if(j&&j.current){S.temp=j.current.temperature_2m;renderAll()}}).catch(()=>{});
  renderAll()},()=>{},{timeout:10000,maximumAge:3600000})}catch(e){}
}
applyLang();renderTabs();fillForm();detect();renderOnb();resolvePhotos();
}
