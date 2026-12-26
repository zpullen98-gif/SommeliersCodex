'use strict';
/* The must-show list: the places the Court's rows and each region record name
   that can stand on a map as a dot, and the context towns nothing names
   ("fillers", kept in the data and shown folded, never deleted).
   Usage: node .scripts/atlas-regions/must-show.cjs <gazetteer-cache>   writes must-show.json and REPORT-7e.md
          node .scripts/atlas-regions/must-show.cjs --check              exits 1 when the list is stale
   The cache, kept outside the repository, holds communes.json from
   https://geo.api.gouv.fr/communes?fields=nom,centre,code and, per country,
   <CC>.tsv cut from https://download.geonames.org/export/dump/<CC>.zip
   (columns id,name,ascii,aliases,lat,lon,class,code,country,admin1,population). */
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const root=path.resolve(__dirname,'../..'),here=f=>path.join(__dirname,f);
const catalog=require('../atlas-v3/catalog.cjs'),windows=require('./windows.cjs'),curation=require('./must-show-curation.cjs');
const INPUTS=['js/data-regions.js','js/data-cms.js','.scripts/atlas-regions/lesson-places.json','.scripts/atlas-regions/windows.cjs','.scripts/atlas-regions/must-show-curation.cjs','.scripts/atlas-regions/must-show.cjs',
 ...fs.readdirSync(path.join(root,'js/regions')).filter(f=>f.endsWith('.json')).sort().map(f=>'js/regions/'+f)];
const inputsHash=()=>crypto.createHash('sha256').update(INPUTS.map(f=>f+'\0'+fs.readFileSync(path.join(root,f),'utf8')).join('\0')).digest('hex');
const OUT=here('must-show.json');
if(process.argv[2]==='--check'){
 const ok=fs.existsSync(OUT)&&require(OUT).inputs===inputsHash();
 console.log(ok?'PASS: must-show.json matches its inputs':'STALE: must-show.json; run must-show.cjs <gazetteer-cache>');
 process.exit(ok?0:1);
}
const cache=process.argv[2];if(!cache)throw Error('Pass the gazetteer cache directory, or --check');
const read=(f,n)=>{const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(root,'js',f),'utf8')+';this.X='+n,c);return c.X;};
const REGIONS=read('data-regions.js','REGIONS'),CMS=read('data-cms.js','CMS'),ATLAS=read('data-field-atlas.js','FIELD_ATLAS');
const lesson=require('./lesson-places.json').regions,geography=require('./geography.json');
const norm=s=>String(s).replace(/<[^>]*>/g,' ').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/ß/g,'ss').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const inB=(p,b)=>p.lon>=b[0]&&p.lon<=b[2]&&p.lat>=b[1]&&p.lat<=b[3];
const round=n=>Math.round(n*1e5)/1e5;

/* codex54's v54SubjectFor, by slug: the Court subject codex69 draws */
const STYLE_IDS=new Set(['viticulture','vinification','world-sparkling-wines','sweet-wines','fortified-wines']);
function subjectFor(r){
 const rank=(a,b)=>STYLE_IDS.has(a.id)-STYLE_IDS.has(b.id)||(a.map.regions||[]).length-(b.map.regions||[]).length||(a.order||0)-(b.order||0);
 const by=(k,w)=>CMS.subjects.filter(s=>s.map&&(s.map[k]||[]).includes(w)).sort(rank);
 const hit=by('regions',r.slug);if(hit.length)return hit[0];
 const c=by('countries',r.sheet),p=c.filter(s=>!STYLE_IDS.has(s.id));
 return p.length===1?p[0]:p.length?null:c[0]||null;
}

/* gazetteers */
const ISO={france:'FR',germany:'DE',italy:'IT',spain:'ES',portugal:'PT',austria:'AT',australia:'AU','new-zealand':'NZ',hungary:'HU',greece:'GR','south-africa':'ZA',argentina:'AR',chile:'CL',california:'US',oregon:'US',washington:'US','new-york':'US'};
const SLUG_ISO={virginia:'US'};
const gaz={},index={};
function load(cc){
 if(index[cc])return index[cc];
 const list=fs.readFileSync(path.join(cache,cc+'.tsv'),'utf8').split('\n').filter(Boolean).map(l=>{const a=l.split('\t');return{id:+a[0],name:a[1],ascii:a[2],aliases:a[3]?a[3].split(','):[],lat:+a[4],lon:+a[5],cls:a[6],code:a[7],pop:+a[10]||0};});
 const main=new Map(),alias=new Map(),put=(m,n,p)=>{if(n.length<3)return;const x=m.get(n);if(!x)m.set(n,[p]);else if(x[x.length-1]!==p)x.push(p);};
 for(const p of list){put(main,norm(p.name),p);put(main,norm(p.ascii),p);for(const a of p.aliases)put(alias,norm(a),p);}
 gaz[cc]=list;return index[cc]={main,alias};
}
const communes=JSON.parse(fs.readFileSync(path.join(cache,'communes.json'),'utf8')).filter(c=>c.centre);
const communeBy=new Map();for(const c of communes){const n=norm(c.nom);if(!communeBy.has(n))communeBy.set(n,[]);communeBy.get(n).push({name:c.nom,code:c.code,lon:c.centre.coordinates[0],lat:c.centre.coordinates[1]});}
const water=new Map();
for(const w of geography.water){if(!w.name)continue;const pts=[];const walk=c=>typeof c[0]==='number'?pts.push(c):c.forEach(walk);walk(w.geometry.coordinates);const n=norm(w.name);water.set(n,(water.get(n)||[]).concat(pts));}

const kindOf=g=>g.cls==='P'?'town or village':g.cls==='H'?'river':g.cls==='T'?(/^ISL/.test(g.code)?'island':/^VAL/.test(g.code)?'valley':'hill'):g.cls==='A'?(/^ADM4/.test(g.code)?'commune':'administrative area'):'district';
const isArea=k=>['valley','administrative area','district'].includes(k);
function locate(name,slug,iso,b){
 const n=norm(name),fix=(curation.at[slug]||{})[name];
 const les=lesson[slug],L=les&&[...les.study,...les.context].find(p=>norm(p.name)===n);
 if(L)return{lon:L.lon,lat:L.lat,kind:'town or village',source:'lesson-places (GeoNames)',url:L.sourceUrl};
 const ix=load(iso);
 if(fix){const g=gaz[iso].find(x=>x.id===fix);if(!g)throw Error('Reviewed id missing '+slug+' '+name);return{lon:g.lon,lat:g.lat,kind:kindOf(g),source:'GeoNames (reviewed)',url:'https://www.geonames.org/'+g.id+'/'};}
 if(water.has(n)){const pts=water.get(n).filter(p=>inB({lon:p[0],lat:p[1]},b));if(pts.length){const p=pts[pts.length>>1];return{lon:round(p[0]),lat:round(p[1]),kind:'river',source:'Natural Earth (a point on the course)',url:'https://www.naturalearthdata.com/downloads/10m-physical-vectors/'};}}
 if(iso==='FR'){const c=(communeBy.get(n)||[]).filter(c=>inB(c,b));if(c.length===1)return{lon:round(c[0].lon),lat:round(c[0].lat),kind:'commune',source:'geo.api.gouv.fr',url:'https://geo.api.gouv.fr/communes/'+c[0].code};}
 let ambiguous=false;
 for(const m of [ix.main,ix.alias]){
  const hit=(m.get(n)||[]).filter(g=>inB(g,b));if(!hit.length)continue;
  for(const cls of ['P','T','H','A','L']){
   const a=hit.filter(g=>g.cls===cls).sort((x,y)=>y.pop-x.pop);if(!a.length)continue;
   const near=a.every(g=>Math.hypot(g.lon-a[0].lon,g.lat-a[0].lat)<.08);
   if(a.length===1||near||(a[0].pop>0&&a[0].pop>=5*(a[1].pop||0))){const g=a[0];return{lon:g.lon,lat:g.lat,kind:kindOf(g),source:'GeoNames'+(m===ix.alias?' (alternative name)':''),url:'https://www.geonames.org/'+g.id+'/'};}
   ambiguous=true;break;
  }
  break;
 }
 return ambiguous?{why:'several places of this name in the window'}:{why:'no gazetteer point under this name in the window'};
}

water.set('douro',water.get('duero')||[]);

/* candidates */
const rec={};for(const f of fs.readdirSync(path.join(root,'js/regions')))if(f.endsWith('.json'))Object.assign(rec,JSON.parse(fs.readFileSync(path.join(root,'js/regions',f),'utf8')).records);
const flat=ps=>(ps||[]).flatMap(p=>[p,...flat(p.places)]);
const grapes=new Set(REGIONS.regions.flatMap(r=>r.grapes.map(g=>g.name)).flatMap(n=>n.split('/')).map(norm));
const countryNames=new Set(['france','italy','spain','portugal','germany','austria','hungary','greece','australia','new zealand','south africa','argentina','chile','canada','mexico','england','switzerland','uruguay','lebanon','georgia','united states','europe']);
const stop=new Set(curation.never.map(norm));
const split=s=>{const out=[s.replace(/\s*\([^)]*\)/g,'').trim()];for(const m of s.matchAll(/\(([^)]+)\)/g))out.push(m[1]);const parts=out[0].split(/\s+and\s+|,\s*|\s*\/\s*/).map(x=>x.replace(/^the /i,'').trim()).filter(Boolean);return[...new Set([...parts.length>1?parts:out.slice(0,1),...out.slice(1)])];};
const LINK=new Set(['de','d','du','des','la','le','les','sur','sous','en','di','del','della','dei','da','do','dos','das','y','am','an','der','upon','on','l','aux','lès','les']);
function phrases(text,has){
 const out=[];
 for(const chunk of String(text).replace(/<[^>]*>/g,' ').split(/[.,;:()?!"“”\[\]]| and | or | to |\n/)){
  const t=chunk.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*[’']?/gu)||[];
  for(let i=0;i<t.length;i++){
   if(!/^\p{Lu}/u.test(t[i]))continue;
   for(let j=Math.min(t.length,i+6);j>i;j--){
    if(!/^\p{Lu}/u.test(t[j-1]))continue;
    if(!t.slice(i,j).every(w=>/^\p{Lu}/u.test(w)||LINK.has(w.toLowerCase())||/^[dl][’']\p{Lu}/u.test(w)))continue;
    const s=t.slice(i,j).join(' ').replace(/[’']s$/,'');
    if(has(norm(s))){out.push(s);i=j-1;break;}
   }
  }
 }
 return out;
}
const regionsOut=[];
const namedText={};
for(const r of REGIONS.regions){
 const R=rec[r.slug],S=subjectFor(r),iso=SLUG_ISO[r.slug]||ISO[r.sheet];
 if(!iso)throw Error('No country for '+r.slug);
 const b=windows[r.slug];if(!b)throw Error('No window '+r.slug);
 const ix=load(iso),has=n=>n.length>=3&&!/^\d+$/.test(n)&&(ix.main.has(n)&&ix.main.get(n).some(g=>inB(g,b))||water.has(n)&&water.get(n).some(p=>inB({lon:p[0],lat:p[1]},b)));
 const producers=new Set(JSON.stringify(R.producers||[]).match(/"name":"[^"]+"/g)?.map(x=>norm(x.slice(8,-1)))||[]);
 const cand=new Map();
 const add=(name,where,heading,parent)=>{
  const n=norm(name);if(!n||stop.has(n)||(curation.drop[r.slug]||[]).some(d=>norm(d)===n)||grapes.has(n)||countryNames.has(n)||producers.has(n))return;
  if(!cand.has(n))cand.set(n,{name,named:[],heading:false,parent:false});
  const c=cand.get(n);if(!c.named.includes(where))c.named.push(where);
  c.heading=c.heading||!!heading;c.parent=c.parent||!!parent;
 };
 for(const p of flat(R.places))for(const s of split(p.name))add(s,'record places',true,p.places&&p.places.length);
 for(const [w] of R.say||[])if(has(norm(w)))add(w,'record say');
 for(const row of S?S.rows:[])for(const key of ['topic','intro','certified'])for(const s of phrases(row[key]||'',has))add(s,'row '+key+': '+String(row.topic).replace(/<[^>]*>/g,''));
 for(const [name] of Object.entries(curation.at[r.slug]||{}))add(name,'record places',true);
 const places=[],leftOut=[];
 for(const c of cand.values()){
  const fromRecord=c.named.some(w=>w.startsWith('record'));
  const left=((curation.leave||{})[r.slug]||{})[c.name];
  const at=left?{why:left}:locate(c.name,r.slug,iso,b);
  const named=fromRecord?c.named:c.named.slice(0,3);
  if(at.why){if(c.heading||left)leftOut.push({name:c.name,named,why:at.why,...(c.parent?{area:true}:{})});continue;}
  const area=isArea(at.kind)||(curation.areas[r.slug]||[]).includes(c.name);
  places.push({name:c.name,region:r.slug,named,lon:at.lon,lat:at.lat,kind:at.kind,source:at.source,url:at.url,...(area?{area:true}:{})});
 }
 namedText[r.slug]={sheet:r.sheet,text:' '+norm(JSON.stringify([R,r.districts,S?S.rows:[],((lesson[r.slug]||{}).study||[]).map(p=>[p.name,p.lessonName])]))+' '};
 regionsOut.push({slug:r.slug,mapless:r.mapless===1,subject:S?S.id:null,places:places.sort((x,y)=>x.name.localeCompare(y.name)),leftOut});
}
/* fillers: context towns nothing names and that are not the anchor city */
const fillers={};
for(const m of ATLAS.maps.filter(m=>!m.part)){
 const r=REGIONS.regions.find(x=>x.slug===m.id);
 const entry=r&&catalog.sheets[r.sheet].regions[r.index];
 const anchors=r?[r.name,...(entry?entry.anchors:[]).map(a=>a.name||a.label)].map(norm):[];
 const text=r?namedText[r.slug].text:Object.values(namedText).filter(t=>t.sheet===m.countryKey).map(t=>t.text).join(' ')+' '+norm(JSON.stringify([m.notes,m.summary,CMS.subjects.filter(s=>(s.map.countries||[]).includes(m.countryKey)).map(s=>s.rows)]))+' ';
 const f=m.places.concat(m.context||[]).filter(p=>p.kind==='town / city context'&&!text.includes(' '+norm(p.name)+' ')&&!anchors.includes(norm(p.name))).map(p=>p.name);
 if(f.length)fillers[m.id]=f;
}
fs.writeFileSync(OUT,JSON.stringify({inputs:inputsHash(),attribution:'Coordinates from GeoNames (CC BY 4.0, https://www.geonames.org/), geo.api.gouv.fr (Licence Ouverte) and Natural Earth (public domain). Points orient a reader; no boundary is implied.',regions:regionsOut,fillers},null,1)+'\n');
const sum=f=>regionsOut.reduce((n,r)=>n+f(r),0),reuse=p=>p.source.startsWith('lesson-places');
const nf=Object.values(fillers).reduce((n,a)=>n+a.length,0);
const rows=regionsOut.map(r=>`| ${r.slug}${r.mapless?' (mapless)':''} | ${r.places.length} | ${r.places.filter(reuse).length} | ${r.places.filter(p=>!reuse(p)).length} | ${r.places.filter(p=>p.area).length} | ${r.leftOut.length} |`);
const left=regionsOut.filter(r=>r.leftOut.length).map(r=>`- ${r.slug}: ${r.leftOut.map(l=>l.name+(l.why.startsWith('no gazetteer')?'':l.why.startsWith('several')?' (several of this name)':' ('+l.why+')')).join('; ')}`);
fs.writeFileSync(here('REPORT-7e.md'),`# Wave 7e: the must-show list

Built by must-show.cjs into must-show.json. Totals over ${regionsOut.length} regions: ${sum(r=>r.places.length)} must-show entries (a place counts once in each region that names it), ${sum(r=>r.places.filter(reuse).length)} matched to an existing lesson-places coordinate, ${sum(r=>r.places.filter(p=>!reuse(p)).length)} newly sourced, ${sum(r=>r.places.filter(p=>p.area).length)} of them flagged as areas, ${sum(r=>r.leftOut.length)} headings left out. Fillers: ${nf} on ${Object.keys(fillers).length} maps.

## Limits

- Left out lists region record headings (places by design), and names from must-show-curation.cjs whose only point is not the place meant, with the reason. A capitalised phrase in a row or a say list that matches no gazetteer point cannot be told from a grape, style or producer, so it is not listed.
- Headings left out are mostly districts, appellations and vineyards with no gazetteer point of that name; none was given a guessed coordinate.
- A match by name is not proof of the sense meant. The names were read once and the homonyms put in must-show-curation.cjs; check a dot again when it is drawn.
- Rows are those of the one Court subject codex69 draws for a region. A shared subject's place goes to each region whose window holds it.
- A river dot is one point on its course.

| region | found | existing coordinate | newly sourced | areas | left out |
|---|---|---|---|---|---|
${rows.join('\n')}

## Left out

${left.join('\n')}
`);
console.log(regionsOut.length,'regions',sum(r=>r.places.length),'places',sum(r=>r.leftOut.length),'left out',nf,'fillers');
if(process.env.DUMP)for(const r of regionsOut)console.log(r.slug+': '+r.places.map(p=>p.name+(p.named.some(w=>w.startsWith('record p')||w.startsWith('record d'))?'':'*')+(p.kind==='town or village'||p.kind==='commune'?'':'['+p.kind[0]+']')).join(', '));
