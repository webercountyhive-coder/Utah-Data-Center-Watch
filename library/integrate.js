(function(){
 const c=window.HIVE_PAGES_CHUNKS||[];
 const existing=new Set(records.map(r=>r.url));
 const titleNames={};
 function assignTitle(path,shelf){const leaf=path.split('/').pop();if(/^index\.html?$/i.test(leaf))return shelf+" — section home";return decodeURIComponent(leaf.replace(/\.html?$/i,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim()).replace(/\b[a-z]/g,letter=>letter.toUpperCase())}
 const preserve=new Map(records.map(x=>[x.url,x]));
 const catalog=[];
 for(const group of c.flat()){
  const [owner,repo]=group.repo.split('/');
  for(const path of group.pages){
   const url="https://"+owner+".github.io/"+repo+"/"+path.split('/').map(encodeURIComponent).join('/');
   if(existing.has(url))continue;
   existing.add(url);
   catalog.push({title:assignTitle(path,group.shelf),url,category:group.collection,shelf:group.shelf,path,
     sourceLabel:path==="index.html"?"Hive research section ↗":"Hive research page ↗",
     status:"File confirmed in GitHub; title inferred from filename; live URL not individually tested"});
  }
 }
 const allPosts=window.HIVE_SUBSTACK_POSTS||[];
 const oldUrls=new Set(records.map(r=>r.url));
 let addedPosts=0;
 for(const p of allPosts){
  if(oldUrls.has(p.url))continue;
  oldUrls.add(p.url);
  records.push({title:p.title,url:p.url,category:categorize(p.title),sourceLabel:"Substack ↗",status:p.match_status,source:"substack"});
  addedPosts++;
 }
 for(const r of records){if(!r.sourceLabel)r.sourceLabel="Substack ↗";if(!r.source)r.source="substack";}
 for(const x of catalog)records.push(x);
 const entities=window.HIVE_ENCYCLOPEDIA_ENTRIES||[];
 for(const entry of entities){
   records.push({title:entry.name+" ("+entry.call+")",url:"https://weber-county-hive.github.io/-weber-county-hive-index/encyclopedia.html#"+encodeURIComponent(entry.id),category:"Follow the Connections",sourceLabel:entry.type==="person"?"Hive Encyclopedia · Person ↗":"Hive Encyclopedia · Organization ↗",shelf:"Hive Encyclopedia",path:entry.id,callCode:entry.call,status:"Existing encyclopedia entry"});
 }
 function categorize(t){
  t=t.toLowerCase();
  if(/stratos|nuclear|solar|data center|water|lake|grid|power|energy|milford|prism|cobalt|river|land/.test(t))return "Land, Water & Energy";
  if(/contribution|money|tax|financ|budget|bond|incentive|pay|cost|dollar|million|fee|pid/.test(t))return "Follow the Money";
  if(/court|rubicon|lawsuit|immigration|ice|287g|justice|audit|surveillance/.test(t))return "Courts & Accountability";
  if(/candidate|election|voter|ballot|bill|legislat|referendum|poll|gop|primary/.test(t))return "Elections & Laws";
  if(/powder mountain|ogden|weber|county|town|city|housing|community|development/.test(t))return "Places & Communities";
  if(/history|explain|past|timeline|sunday buzz|weekly/.test(t))return "History & Explainers";
  return "Government & Power";
 }
 const summary=document.querySelector('#library .summary');
 if(summary)summary.textContent="Search the connected Hive catalog: published Substack links and actual GitHub page files. Each subject shows five results until expanded. Filename-derived titles and uncertain article matches remain flagged for review.";
 const note=document.querySelector('main .note');
 if(note)note.textContent="Search coverage: "+c.flat().length+" repository sections, "+catalog.length+" GitHub HTML pages and "+(allPosts.length+preserve.size)+" Substack/preview entries before URL deduplication. Also indexed: "+entities.length+" original Hive Encyclopedia people and organizations. Some titles are inferred from filenames; dates, duplicate status and individual live links require verification. Original Hive catalog numbers have not been changed.";
 const qbox=document.querySelector('#q');if(qbox)qbox.placeholder="Search titles, counties, projects, filenames…";
 const h=document.querySelector('#library-heading');if(h)h.textContent="Find Hive articles & research";
 window.HIVE_LIBRARY_TOTALS={repositories:c.flat().length,githubPages:catalog.length,encyclopediaEntries:entities.length,substackCandidates:allPosts.length,substackNew:addedPosts,total:records.length};
 render();
})();