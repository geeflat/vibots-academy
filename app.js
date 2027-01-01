(() => {
const {team,objectives,lessons,terms,gitReminders,sections}=window.CURRICULUM;
const lookup=Object.fromEntries(lessons.map(l=>[l.id,l]));
const all=objectives.flatMap(o=>o.lessons);
const main=document.getElementById('main'),side=document.getElementById('sidebar'),context=document.getElementById('context');
const key='vibots-academy-progress-v0.1';let completed=new Set(),archivedCompleted=new Set(),storageOK=true;
try{const old=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(old)){completed=new Set(old.filter(id=>lookup[id]));archivedCompleted=new Set(old.filter(id=>!lookup[id]&&(window.CURRICULUM.archivedLessonIds||[]).includes(id)));}}catch{storageOK=false;}
function save(){try{localStorage.setItem(key,JSON.stringify([...completed,...archivedCompleted]));}catch{storageOK=false;}}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rich(x){
  const source=String(x??''), token=/\[\[(\w+)\]\]|\x60([^\x60\n]+)\x60|\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\((https?:\/\/[^)\s]+|#[\w-]+)\)/g;
  let html='',last=0;
  for(const m of source.matchAll(token)){
    html+=esc(source.slice(last,m.index));last=m.index+m[0].length;
    if(m[1]&&terms[m[1]])html+='<button type="button" class="term" data-term="'+m[1]+'" aria-expanded="false">'+esc(terms[m[1]].name.toLowerCase())+'</button>';
    else if(m[2])html+='<code>'+esc(m[2])+'</code>';
    else if(m[3])html+='<strong>'+esc(m[3])+'</strong>';
    else if(m[4]){
      let href=m[5];
      if(href.startsWith('#')){const id=href.slice(1);if(!lookup[id]){html+=esc(m[0]);continue;}if(location.hash.startsWith('#review-'))href='#review-'+id;html+='<a href="'+esc(href)+'">'+esc(m[4])+'</a>';}
      else html+='<a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(m[4])+'</a>';
    }else html+=esc(m[0]);
  }
  return html+esc(source.slice(last));
}
// Flat Markdown prose blocks are rendered as paragraphs or real unordered lists.
function richBlocks(value){
  return String(value??'').split(/\n\n+/).filter(Boolean).map(block=>{
    const lines=block.split('\n');
    if(lines.every(line=>line.startsWith('- ')))return '<ul class="lesson-bullets">'+lines.map(line=>'<li>'+rich(line.slice(2))+'</li>').join('')+'</ul>';
    return '<p>'+rich(block)+'</p>';
  }).join('');
}
function syntax(line){if(line.trimStart().startsWith('//'))return '<span class="code-comment">'+esc(line)+'</span>';const re=/\b(private|public|class|void|import|package|extends|if|else|boolean|double|true|false|int|new|TalonFX|TimedRobot|XboxController|motor|controller|Robot|robotInit|robotPeriodic)\b/g;return line.split(re).map((x,i)=>i%2?'<span class="'+(['private','public','class','void','import','package','extends','if','else','boolean','double','true','false','int','new'].includes(x)?'code-key':['TalonFX','TimedRobot','XboxController','Robot'].includes(x)?'code-type':'code-name')+'">'+esc(x)+'</span>':esc(x)).join('');}
function pct(o){return o.lessons.length?Math.round(o.lessons.filter(x=>completed.has(x)).length/o.lessons.length*100):0;}
const progress=(n)=>'<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+n+'"><span style="width:'+n+'%"></span></div>';

const objectiveById=Object.fromEntries(objectives.map(o=>[o.id,o]));
const resumeKey=key+'-resume';
let lastLesson=null;
try{lastLesson=localStorage.getItem(resumeKey);}catch{}
const done=o=>o.lessons.length>0&&o.lessons.every(id=>completed.has(id));
const ready=o=>(o.requires||[]).every(id=>objectiveById[id]&&done(objectiveById[id]));
const remaining=o=>o.lessons.find(id=>!completed.has(id));
const target=o=>remaining(o)||o.lessons[0];
const available=()=>objectives.filter(o=>o.lessons.length&&ready(o)&&!done(o));
function remember(l){if(completed.has(l.id))return;lastLesson=l.id;try{localStorage.setItem(resumeKey,l.id);}catch{}}
function nextRecommendation(o){const next=objectiveById[o.recommendedNext];function unlockedPrereq(x){if(!x||done(x))return null;if(x.lessons.length&&ready(x))return x;for(const id of x.requires||[]){const candidate=unlockedPrereq(objectiveById[id]);if(candidate)return candidate;}return null;}return unlockedPrereq(next);}
function recommended(){const last=lookup[lastLesson];if(last){const o=objectiveById[last.objective];if(ready(o)&&!done(o))return o;const next=nextRecommendation(o);if(next)return next;}return available()[0];}
function unmet(o){return (o.requires||[]).filter(id=>!done(objectiveById[id])).map(id=>objectiveById[id].title);}
function objectiveCard(o,rec=false){
  const count=o.lessons.filter(id=>completed.has(id)).length;
  const status=!o.lessons.length?'Planned':done(o)?'Completed':!ready(o)?'Requires '+unmet(o).join(', '):count?'Continue objective':'Start objective';
  const body=(rec?'<span class="recommended-tag">Recommended next</span>':'')+'<h3>'+esc(o.title)+'</h3><p>'+esc(o.goal)+'</p>'+(o.lessons.length?progress(pct(o))+'<span class="objective-count">'+count+' / '+o.lessons.length+' lessons</span>':'')+'<span class="meta">'+esc(status)+(o.lessons.length&&ready(o)?' →':'')+'</span>';
  return o.lessons.length&&ready(o)?'<a href="#'+target(o)+'" class="objective-card'+(rec?' recommended-card':'')+'">'+body+'</a>':'<div class="objective-card planned">'+body+'</div>';
}
function choiceGrid(os,rec){return '<div class="home-grid">'+os.map(o=>objectiveCard(o,o===rec)).join('')+'</div>';}
// The section map is data-driven; edges are actual direct prerequisites within each section.
const yearSubjects=sections.filter(g=>g.id!=='optional').flatMap(g=>g.subjects);
const yearLessons=yearSubjects.flatMap(id=>objectiveById[id].lessons);
const sectionOf=id=>sections.find(g=>g.subjects.includes(id));
function groupCount(g){const ids=g.subjects.flatMap(id=>objectiveById[id].lessons);return ids.length?ids.filter(id=>completed.has(id)).length+' / '+ids.length+' lessons':'Planned';}
function sectionMap(active,review=false){
  const current=sectionOf(active)||sections.find(g=>g.id==='s1');
  return '<details class="section-map" open><summary>First year · Progression map</summary><div class="section-map-content">'+sections.filter(g=>g.id!=='optional'||g===current).map(g=>{
    const nodes=g.nodes||{}, entries=Object.entries(nodes);
    const width=g.id==='s1'?680:600;
    const lines=entries.flatMap(([id,[x,y]])=>(objectiveById[id].requires||[]).filter(r=>nodes[r]).map(r=>'<line x1="'+nodes[r][0]+'" y1="'+nodes[r][1]+'" x2="'+x+'" y2="'+y+'"/>')).join('');
    const circles=entries.map(([id,[x,y,label]])=>{
      const o=objectiveById[id],count=o.lessons.filter(l=>completed.has(l)).length, state=done(o)?'done':id===active||count?'started':ready(o)?'available':'locked';
      const href='#'+(review||!ready(o)?'review-':'')+target(o);
      const desc=o.title+' — '+count+' of '+o.lessons.length+' complete'+(!ready(o)?' (review only; prerequisites incomplete)':'');
      return '<a href="'+href+'" class="map-node '+state+'" aria-label="'+esc(desc)+'"'+(id===active?' aria-current="page"':'')+'><title>'+esc(desc)+'</title><circle cx="'+x+'" cy="'+y+'" r="10"/>'+(done(o)?'<text class="map-check" x="'+x+'" y="'+(y+4)+'">✓</text>':'')+'<text class="map-label" x="'+x+'" y="'+(y+23)+'">'+esc(label)+'</text><text class="map-count" x="'+x+'" y="'+(y+34)+'">'+count+'/'+o.lessons.length+'</text></a>';
    }).join('');
    return '<details class="map-section" '+(g===current?'open':'')+'><summary><span>'+esc(g.title)+'</span><small>'+groupCount(g)+'</small></summary>'+(entries.length?'<div class="map-scroll"><svg viewBox="0 0 '+width+' 153" role="group" aria-label="'+esc(g.title+' subject prerequisites')+'"><g class="map-lines">'+lines+'</g>'+circles+'</svg></div>':'<ul class="planned-subjects">'+(g.planned||[]).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>')+'</details>';
  }).join('')+'<div class="map-legend"><span><i class="done"></i>Completed</span><span><i class="started"></i>In progress / current</span><span><i></i>Not started</span><span>Lines show prerequisites in this section.</span></div></div></details>';
}
function pageNext(o){
  if(!o.lessons.length){pageLocked(o);return;}
  if(!done(o)){const next=remaining(o);main.innerHTML='<header class="lesson-head"><h1>Finish '+esc(o.title)+'</h1><p class="subtitle">There are still lessons to complete in this objective.</p></header><a class="button primary" href="#'+next+'">Continue '+esc(lookup[next].title)+' →</a>';context.innerHTML='';return;}
  const choices=available(),direct=choices.filter(x=>(x.requires||[]).includes(o.id)),rec=nextRecommendation(o)||direct[0]||recommended();
  const ordered=[...(rec?[rec]:[]),...direct.filter(x=>x!==rec),...choices.filter(x=>x!==rec&&!direct.includes(x))];
  const upcoming=objectives.filter(x=>!x.lessons.length&&(x.requires||[]).includes(o.id));
  main.innerHTML='<div class="crumb"><a href="#home">Academy</a><span>›</span>'+esc(o.title)+'</div><header class="lesson-head"><div class="eyebrow objective-win">✓ Objective complete</div><h1>'+esc(o.title)+'</h1><p class="subtitle">'+esc(o.goal)+'</p></header><h2>What would you like to learn next?</h2><p class="muted">Choose an objective that interests you. You can come back to the others later.</p>'+(ordered.length?choiceGrid(ordered,rec):'<p class="block muted">You’ve completed all currently available objectives.</p>')+(upcoming.length?'<h2>Coming next in this path</h2>'+choiceGrid(upcoming):'')+'<a href="#home" class="button">View all learning paths</a>';
  context.innerHTML='<div class="context-inner"><div class="context-title">Objective complete</div><div class="context-card"><strong>'+esc(o.title)+'</strong>'+progress(100)+'<p>'+o.lessons.length+' / '+o.lessons.length+' lessons complete</p></div></div>';
}
function pageLocked(o){main.innerHTML='<header class="lesson-head"><h1>'+esc(o.title)+'</h1><p class="subtitle">'+(!o.lessons.length?'This objective is planned and not yet available.':'Complete the prerequisite objectives first.')+'</p></header>'+choiceGrid((o.requires||[]).map(id=>objectiveById[id]).filter(x=>!done(x)))+'<a class="button" href="#home">My learning</a>';context.innerHTML='';}
const imageUrl=path=>path.split('/').map(encodeURIComponent).join('/');
function shot(image,caption,annotations=[]){const url=imageUrl(image);const boxes=annotations.map((n,i)=>'<span class="shot-region" aria-hidden="true" style="left:'+Number(n.x)+'%;top:'+Number(n.y)+'%;width:'+Number(n.w)+'%;height:'+Number(n.h)+'%"><span class="shot-number">'+(i+1)+'</span></span>').join('');const notes=annotations.length?'<ol class="shot-notes" hidden>'+annotations.map((n,i)=>'<li><span class="annotation-number">'+(i+1)+'</span><div><strong>'+esc(n.label)+'</strong><p>'+rich(n.text)+'</p></div></li>').join('')+'</ol>':'';return '<figure class="shot"><a class="shot-open" hidden target="_blank" rel="noopener noreferrer" href="'+url+'" aria-label="'+esc('Open full-size screenshot: '+caption)+'" title="Open original screenshot at full size"><img data-image="'+esc(image)+'" alt="'+esc(caption)+'">'+boxes+'</a><div class="shot-placeholder"><span class="camera" aria-hidden="true">▣</span><strong>Screenshot to be added</strong><small>'+esc(caption)+'</small><small>'+esc(image)+'</small></div><figcaption>'+esc(caption)+'</figcaption>'+notes+'</figure>';}
function parts(p){return '<dl class="parts">'+p.map(([label,desc])=>'<div class="part"><dt><code>'+esc(label)+'</code></dt><dd>'+rich(desc)+'</dd></div>').join('')+'</dl>';}
function gitNote(l,when,review=false){if(!l.gitReminder?.includes(when)||!gitReminders?.[when])return '';const note=gitReminders[when];return '<aside class="git-reminder" aria-label="'+esc(note.title)+'"><h3>'+esc(note.title)+'</h3><ul>'+note.items.map(item=>'<li>'+rich(item)+'</li>').join('')+'</ul><div class="git-reminder-links">'+note.links.map(id=>'<a href="#'+(review?'review-':'')+id+'" data-return="'+(review?'review-':'')+l.id+'">'+esc(lookup[id].title)+' ↗</a>').join('')+'</div></aside>';}
function lessonPlan(l){return '<section id="steps" class="lesson-plan block"><h2>Steps in this lesson</h2><ol>'+l.sections.map((s,i)=>'<li><a href="#block-'+i+'" data-section="block-'+i+'">'+esc(s.title)+'</a></li>').join('')+'</ol></section>';}
function referenceCheckpoint(l){const r=l.reference;return r?'<section id="reference" class="block"><details class="accordion reference-checkpoint"><summary>Reference checkpoint — compare your completed code</summary><div class="reference-body">'+richBlocks(r.text)+codeBlock(r.code)+'</div></details></section>':'';}
function completion(l,review=false){const criteria=l.completion||[l.check];return '<section id="check" class="checkpoint"><h2>Ready to move on?</h2><p>'+ (review?'When taking this lesson, you should be able to confirm:':'Mark this lesson complete when you can confirm:') +'</p><ul class="completion-list">'+criteria.map(c=>'<li>'+rich(c)+'</li>').join('')+'</ul></section>';}
function codeBlock(c){const ranges=c.highlights||[];const lines=c.text.split('\n').map((line,i)=>'<span class="code-line'+(ranges.some(r=>i+1>=r.from&&i+1<=r.to)?' code-highlight':'')+'">'+syntax(line)+'</span>').join('');const copyLabel=c.copyText?'Copy new code':'Copy';const copy=c.copy===false?'':'<button type="button" class="copy" data-copy-label="'+copyLabel+'" data-code="'+esc(c.copyText??c.text)+'">'+copyLabel+'</button>';return '<div class="codebox"><div class="codehead"><span>'+esc(c.file)+'</span>'+copy+'</div><pre><code>'+lines+'</code></pre></div>'+(ranges.length?'<p class="code-legend"><span aria-hidden="true"></span>'+esc(c.highlightLabel||'Highlighted code is the part we are adding or changing.')+'</p>':'')+(c.parts?parts(c.parts):'');}
function block(s,i){return '<section class="block lesson-step" id="block-'+i+'"><h2><span class="step-number">'+(i+1)+'</span>'+esc(s.title)+'</h2>'+(s.text?richBlocks(s.text):'')+(s.steps?'<ol class="step-list">'+s.steps.map(step=>'<li>'+rich(step.text)+(step.image?shot(step.image,step.caption,step.annotations):'')+'</li>').join('')+'</ol>':'')+(s.image?shot(s.image,s.caption,s.annotations):'')+(s.code?codeBlock(s.code):'')+(s.parts?parts(s.parts):'')+(s.hints||[]).map(h=>'<details class="accordion lesson-hint"><summary>'+esc(h.title)+'</summary><p>'+rich(h.text)+'</p></details>').join('')+'</section>';}
function refreshImages(){document.querySelectorAll('[data-image]').forEach(img=>{const figure=img.closest('figure'),link=figure.querySelector('.shot-open'),placeholder=figure.querySelector('.shot-placeholder'),notes=figure.querySelector('.shot-notes');img.onload=()=>{link.hidden=false;placeholder.hidden=true;if(notes)notes.hidden=false;};img.onerror=()=>{link.hidden=true;placeholder.hidden=false;if(notes)notes.hidden=true;};img.src=imageUrl(img.dataset.image);});}
function renderSide(id){
  const review=id.startsWith('review-'), lessonId=review?id.slice(7):id, lesson=lookup[lessonId];
  const active=lesson&&(review||ready(objectiveById[lesson.objective])||completed.has(lessonId))?lesson.objective:null,rec=id==='home'?recommended():null;
  const list=objectives.filter(o=>o.lessons.length&&(o.id===active||o.lessons.some(x=>completed.has(x))||lookup[lastLesson]?.objective===o.id||o===rec));
  side.innerHTML='<div class="sidebar-heading">Your learning path</div><a class="lesson-link nav-home '+(id==='home'?'current':'')+'" href="#home"><span aria-hidden="true">⌂</span>My learning</a><a class="lesson-link catalog-nav '+(id==='all-lessons'||id.startsWith('review-')?'current':'')+'" href="#all-lessons"><span aria-hidden="true">☰</span>All lessons</a>'+list.map(o=>{
    const count=o.lessons.filter(x=>completed.has(x)).length;
    const open=o.id===active||(id==='home'&&o===rec&&!done(o));
    return '<details class="nav-objective'+(o.id===active?' active-objective':'')+'" '+(open?'open':'')+'><summary><span class="objective-chevron" aria-hidden="true"></span><span class="objective-name">'+esc(o.title)+'</span><span class="nav-count'+(done(o)?' complete':'')+'" aria-label="'+count+' of '+o.lessons.length+' complete">'+(done(o)?'✓ ': '')+count+'/'+o.lessons.length+'</span></summary><div class="nav-lessons">'+o.lessons.map(id2=>'<a href="#'+(review?'review-':'')+id2+'" class="lesson-link '+(lessonId===id2?'current':'')+'" '+(lessonId===id2?'aria-current="page"':'')+'><span class="lesson-state '+(completed.has(id2)?'done':'')+'" aria-hidden="true">'+(completed.has(id2)?'✓':'')+'</span><span>'+esc(lookup[id2].title)+'</span></a>').join('')+'</div></details>';
  }).join('');
}
function pageHome(){
  const rec=recommended(),started=objectives.filter(o=>o.lessons.length&&o.lessons.some(x=>completed.has(x))&&!done(o)&&ready(o)),availableNow=available().filter(o=>!started.includes(o)),finished=objectives.filter(done),later=objectives.filter(o=>!o.lessons.length||!ready(o)&&!done(o));
  main.innerHTML='<section class="hero"><span class="hero-number" aria-hidden="true">5167</span><div class="eyebrow">Marysville FRC</div><h1>Learn to program a robot.</h1><p>Start with the basics, build a working robot program, and follow hands-on learning paths at your own pace.</p>'+(rec?'<a class="button primary" href="#'+target(rec)+'">'+(completed.size?'Continue learning':'Get started')+' &nbsp; →</a>':'')+'</section>'+sectionMap(rec?.id)+(started.length?'<h2>In progress</h2>'+choiceGrid(started,rec):'')+(availableNow.length?'<h2>Available objectives</h2>'+choiceGrid(availableNow,rec):'')+(finished.length?'<h2>Completed objectives</h2>'+choiceGrid(finished):'')+(later.length?'<details class="accordion later-objectives"><summary>Future objectives ('+later.length+')</summary>'+choiceGrid(later)+'</details>':'')+'<h2 class="block">Review what you know</h2><p class="muted">Return to a completed lesson or browse the reference without resetting progress.</p><a class="button" href="#glossary" style="margin-top:12px">Browse reference</a>';
  context.innerHTML='<div class="context-inner"><div class="context-title">My progress</div><div class="context-card"><strong>'+yearLessons.filter(x=>completed.has(x)).length+' / '+yearLessons.length+' published first-year lessons</strong>'+progress(Math.round(yearLessons.filter(x=>completed.has(x)).length/yearLessons.length*100))+'<p>'+(storageOK?'Saved in this browser.':'Browser storage is unavailable; this session only.')+'</p></div>'+(rec?'<div class="context-title">Recommended next</div><a class="upcoming" href="#'+target(rec)+'">'+esc(lookup[target(rec)].title)+' →</a>':'')+'</div>';
}
// Navigation alone never marks a lesson complete.
function lessonNav(prev,next,review){
  const back=prev?'#'+(review?'review-':'')+prev:review?'#all-lessons':'#home';
  const backLabel=prev?'Previous lesson':review?'All lessons':'My learning';
  const forward=next?'#'+(review?'review-':'')+next:review?'#all-lessons':'#check';
  const forwardLabel=next?'Next lesson':review?'All lessons':'Completion criteria';
  return '<nav class="lesson-nav" aria-label="Lesson navigation"><a class="button" href="'+back+'"'+(prev?' title="'+esc(lookup[prev].title)+'"':'')+'>← '+backLabel+'</a><a class="button" href="'+forward+'"'+(next?' title="'+esc(lookup[next].title)+'"':review?'':' data-section="check"')+'>'+forwardLabel+' →</a></nav>';
}
function pageLesson(l,review=false){const obj=objectives.find(o=>o.id===l.objective);const n=obj.lessons.indexOf(l.id),prev=obj.lessons[n-1],next=obj.lessons[n+1];const nextText=next?lookup[next].title:review?'Back to All lessons':'Choose your next objective';main.innerHTML='<div class="crumb"><a href="#'+(review?'all-lessons':'home')+'">'+(review?'All lessons':'Academy')+'</a><span>›</span><span>'+esc(obj.title)+'</span></div>'+lessonNav(prev,next,review)+sectionMap(obj.id,review)+'<header class="lesson-head"><div class="eyebrow">'+esc(l.label)+' · '+esc(obj.title)+'</div><h1>'+esc(l.title)+'</h1><p class="subtitle">'+rich(l.learn)+'</p><span class="tag">'+(completed.has(l.id)?'✓ Completed':'Lesson '+(n+1)+' of '+obj.lessons.length+' in this preview')+'</span></header>'+(review?'<aside class="review-banner"><div><strong>Review mode</strong><p>Reading this lesson does not change your progress.</p></div>'+(ready(obj)?'<a href="#'+l.id+'">Open in learning path →</a>':'')+'</aside>':'')+'<section id="why" class="purpose"><h2>Why we’re learning this</h2>'+richBlocks(l.why)+'</section><section id="tools" class="block"><h2>Tools you’ll use</h2><div class="tools">'+l.tools.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></section>'+(l.recall?.length?'<section id="recall" class="block"><h2>Remember from previous lessons</h2><div class="recap">'+l.recall.map(id=>'<a href="#'+(review?'review-':'')+id+'" data-return="'+(review?'review-':'')+l.id+'">↗ '+esc(lookup[id].title)+'</a>').join('')+'</div></section>':'')+lessonPlan(l)+gitNote(l,"before",review)+l.sections.map(block).join('')+(l.errors?.length?'<section id="errors" class="block"><h2>Get an error?</h2>'+l.errors.map(([a,b,image,caption])=>'<details class="accordion"><summary>'+rich(a)+'</summary>'+richBlocks(b)+(image?shot(image,caption):'')+'</details>').join('')+'</section>':'')+referenceCheckpoint(l)+completion(l,review)+gitNote(l,"after",review)+(l.refs?.length?'<section class="block"><h2>Further reading</h2><ul class="refs">'+l.refs.map(([a,b])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+esc(b)+'">'+esc(a)+' ↗</a></li>').join('')+'</ul></section>':'')+'<p class="draft-note">Draft for mentor review. Captured screens show the 2026 legacy roboRIO workflow; later season and hardware instructions still need validation.</p><div class="actions">'+(prev?'<a class="button" href="#'+(review?'review-':'')+prev+'">← Previous lesson</a>':review?'':'<a class="button" href="#home">← My learning</a>')+(review?'<a class="button" href="#all-lessons">All lessons</a>'+(next?'<a class="button primary" href="#review-'+next+'">Next review →</a>':''):'<button type="button" class="button primary" id="complete">'+(completed.has(l.id)?'Continue':next?'Mark complete & continue':'Mark complete & choose next')+' →</button>')+'</div>';context.innerHTML='<div class="context-inner"><div class="context-title">Current objective</div><div class="context-card"><strong>'+esc(obj.title)+'</strong>'+progress(pct(obj))+'<p>'+obj.lessons.filter(x=>completed.has(x)).length+' of '+obj.lessons.length+' preview lessons complete</p><p>'+esc(obj.goal)+'</p></div><div class="context-title">On this page</div><a class="anchor" href="#why" data-section="why">Why we’re learning this</a><a class="anchor" href="#tools" data-section="tools">Tools</a>'+(l.recall?.length?'<a class="anchor" href="#recall" data-section="recall">Remember</a>':'')+'<a class="anchor" href="#steps" data-section="steps">Steps in this lesson</a>'+l.sections.map((s,i)=>'<a class="anchor step-anchor" href="#block-'+i+'" data-section="block-'+i+'">'+(i+1)+'. '+esc(s.title)+'</a>').join('')+(l.errors?.length?'<a class="anchor" href="#errors" data-section="errors">Get an error?</a>':'')+'<a class="anchor" href="#check" data-section="check">Completion criteria</a><div class="context-title" style="margin-top:23px">Up next</div><span class="upcoming">'+esc(nextText)+'</span></div>';if(!review)document.getElementById('complete').onclick=()=>{completed.add(l.id);save();location.hash=next?'#'+next:'#next-'+obj.id;};refreshImages();}

// Remember manual objective expansion when reviewing lessons and returning to the catalog.
const catalogExpanded=new Set();
function pageAllLessons(){
  const subjectGroup=o=>'<details class="catalog-group" data-group data-objective="'+esc(o.id)+'"'+(catalogExpanded.has(o.id)?' open':'')+'><summary><span class="catalog-chevron" aria-hidden="true"></span><span class="catalog-heading">'+esc(o.title)+'</span><span class="catalog-count">'+o.lessons.filter(id=>completed.has(id)).length+'/'+o.lessons.length+'</span></summary><ul class="catalog-list">'+o.lessons.map(id=>{const l=lookup[id];return '<li data-filter="'+esc((o.title+' '+l.title+' '+l.label+' '+l.learn+' '+sectionOf(o.id).title).toLowerCase())+'"><a href="#review-'+id+'" class="catalog-link"><span class="catalog-code">'+esc(l.label)+'</span><span class="catalog-title">'+esc(l.title)+'</span><span class="catalog-status'+(completed.has(id)?' done':'')+'">'+(completed.has(id)?'✓ Complete':'Review →')+'</span></a></li>';}).join('')+'</ul></details>';
  const groupsHtml=gs=>gs.map(g=>'<details class="catalog-section" data-section-group="'+g.id+'" open><summary><strong>'+esc(g.title)+'</strong><small>'+groupCount(g)+'</small></summary><div class="catalog-section-body">'+(g.subjects.length?g.subjects.map(id=>subjectGroup(objectiveById[id])).join(''):'<p class="muted">Planned subjects — lessons not yet available.</p><ul class="planned-subjects">'+(g.planned||[]).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>')+'</div></details>').join('');
  main.innerHTML='<header class="lesson-head"><h1>All lessons</h1><p class="subtitle">Browse or search every written lesson. Review any lesson without changing your learning progress.</p></header><label class="catalog-search-label" for="lesson-search">Find a lesson</label><input type="search" id="lesson-search" class="catalog-search" placeholder="Search by title, subject or lesson code" autocomplete="off"><p id="catalog-results" class="muted" role="status">'+all.length+' lessons</p><div id="lesson-catalog"><details class="catalog-year" open><summary><strong>First year</strong><small>'+yearLessons.filter(id=>completed.has(id)).length+' / '+yearLessons.length+' published lessons</small></summary>'+groupsHtml(sections.filter(g=>g.id!=='optional'))+'</details>'+groupsHtml(sections.filter(g=>g.id==='optional'))+'</div><p id="catalog-empty" class="muted" hidden>No lessons match your search.</p>';
  context.innerHTML='';
  const search=document.getElementById('lesson-search'),status=document.getElementById('catalog-results'),empty=document.getElementById('catalog-empty');
  const groups=[...main.querySelectorAll('[data-group]')], sectionGroups=[...main.querySelectorAll('[data-section-group]')],year=main.querySelector('.catalog-year');
  let searching=false,prevSections=new Map(),prevYear=true;
  function rememberExpansion(){for(const group of groups){if(group.open)catalogExpanded.add(group.dataset.objective);else catalogExpanded.delete(group.dataset.objective);}}
  groups.forEach(group=>group.addEventListener('toggle',()=>{if(!searching&&!search.value.trim())rememberExpansion();}));
  main.querySelectorAll('.catalog-link').forEach(link=>link.addEventListener('click',()=>{if(!searching)rememberExpansion();}));
  search.addEventListener('input',()=>{
    const tokens=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let count=0;
    if(!searching&&tokens.length){rememberExpansion();prevSections=new Map(sectionGroups.map(g=>[g,g.open]));prevYear=year.open;}
    searching=!!tokens.length;
    groups.forEach(group=>{
      let matches=0;
      group.querySelectorAll('[data-filter]').forEach(row=>{const match=tokens.every(t=>row.dataset.filter.includes(t));row.hidden=!match;if(match){matches++;count++;}});
      group.hidden=matches===0;
      group.open=searching?matches>0:catalogExpanded.has(group.dataset.objective);
    });
    sectionGroups.forEach(g=>{g.hidden=searching&&![...g.querySelectorAll('[data-group]')].some(x=>!x.hidden);g.open=searching?!g.hidden:(prevSections.get(g)??true);});
    year.hidden=searching&&![...year.querySelectorAll('[data-section-group]')].some(g=>!g.hidden);year.open=searching?!year.hidden:prevYear;
    status.textContent=count+' of '+all.length+' lessons';empty.hidden=count!==0;
  });
}
function pageGlossary(){main.innerHTML='<div class="crumb"><a href="#home">Academy</a><span>›</span>Reference</div><header class="lesson-head"><h1>Programming reference</h1><p class="subtitle">Short definitions with links to the lessons that introduce them.</p></header>'+Object.entries(terms).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([id,t])=>'<section class="reference-entry" id="term-'+id+'"><h3>'+esc(t.name)+'</h3><p>'+esc(t.definition)+'</p><a href="#review-'+t.lesson+'">↗ '+esc(lookup[t.lesson].title)+'</a></section>').join('');context.innerHTML='';}
let pop=null,termButton=null,returnTo=null,hoverTimer=null,suppressFocus=false,pendingTermJump=null;
function closePop(){clearTimeout(hoverTimer);if(pop)pop.remove();if(termButton)termButton.setAttribute('aria-expanded','false');pop=termButton=null;}
// Find the original teaching step rather than navigating to the same lesson hash.
function termSource(key){
  const term=terms[key],lesson=lookup[term.lesson],review=location.hash.startsWith('#review-');
  const marker='[['+key+']]';
  const step=lesson.sections.findIndex(s=>term.section?s.title===term.section:JSON.stringify(s).includes(marker));
  const section=step>=0?'block-'+step:lesson.why.includes(marker)?'why':'steps';
  const route=(review||(!ready(objectiveById[lesson.objective])&&!completed.has(lesson.id))?'review-':'')+lesson.id;
  return {route,section};
}
function openTerm(btn){
  const key=btn.dataset.term,t=terms[key];if(!t)return;
  if(termButton===btn&&pop)return;
  closePop();termButton=btn;btn.setAttribute('aria-expanded','true');
  const source=termSource(key),same=location.hash.slice(1)===source.route;
  pop=document.createElement('div');pop.className='term-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label',t.name);
  pop.innerHTML='<strong>'+esc(t.name)+'</strong><p>'+esc(t.definition)+'</p><a data-term-source="'+esc(key)+'" href="#'+esc(source.route)+'">'+(same?'Jump to this explanation':'Read the original lesson')+' →</a><button class="button" data-close-pop style="font-size:12px;padding:3px 8px;margin-top:8px">Close</button>';
  document.body.append(pop);let r=btn.getBoundingClientRect();
  pop.style.left=Math.max(12,Math.min(r.left,innerWidth-pop.offsetWidth-12))+'px';pop.style.top=Math.max(12,Math.min(r.bottom+6,innerHeight-pop.offsetHeight-12))+'px';
}
function goToTermSource(key){
  const source=termSource(key),current=location.hash.slice(1);closePop();
  if(current===source.route){
    // A same-hash link does not cause a hashchange. Scroll explicitly.
    document.getElementById(source.section)?.scrollIntoView({behavior:'smooth'});
  }else{
    returnTo=current;pendingTermJump=source;location.hash='#'+source.route;
  }
}
document.addEventListener('click',e=>{const target=e.target.closest('button,a');if(target?.dataset.term){openTerm(target);return;}if(target?.dataset.termSource){e.preventDefault();goToTermSource(target.dataset.termSource);return;}if(target?.dataset.return){returnTo=target.dataset.return;}if(target?.hasAttribute('data-close-pop')){closePop();return;}if(target?.dataset.section){e.preventDefault();document.getElementById(target.dataset.section)?.scrollIntoView({behavior:'smooth'});}if(target?.classList.contains('copy')){const btn=target;const fallback=()=>{const t=document.createElement('textarea');t.value=btn.dataset.code;document.body.append(t);t.select();try{document.execCommand('copy');btn.textContent='Copied';}catch{btn.textContent='Select code to copy';}t.remove();};if(navigator.clipboard)navigator.clipboard.writeText(btn.dataset.code).then(()=>btn.textContent='Copied').catch(fallback);else fallback();setTimeout(()=>btn.textContent=btn.dataset.copyLabel||'Copy',1600);}if(pop&&!pop.contains(e.target))closePop();});
document.addEventListener('pointerover',e=>{const btn=e.target.closest?.('[data-term]');if(btn&&e.pointerType==='mouse'){clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>openTerm(btn),260);}});document.addEventListener('pointerout',e=>{if(e.target.closest?.('[data-term]'))clearTimeout(hoverTimer);});document.addEventListener('focusin',e=>{if(!suppressFocus&&e.target.matches?.('[data-term]'))openTerm(e.target);});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const was=termButton;closePop();if(was){suppressFocus=true;was.focus();suppressFocus=false;}}});
const toggle=document.getElementById('nav-toggle');toggle.onclick=()=>{const open=side.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));};
function render(){closePop();const id=location.hash.slice(1)||'home';if(id==='home'||id==='all-lessons')returnTo=null;renderSide(id);side.classList.remove('open');toggle.setAttribute('aria-expanded','false');document.querySelectorAll('.top-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id||(a.hash==='#all-lessons'&&id.startsWith('review-'))));if(lookup[id]){const l=lookup[id],o=objectiveById[l.objective];if(ready(o)||completed.has(id)){remember(l);pageLesson(l);}else pageLocked(o);}else if(id.startsWith('next-')&&objectiveById[id.slice(5)])pageNext(objectiveById[id.slice(5)]);else if(id==='all-lessons')pageAllLessons();else if(id.startsWith('review-')&&lookup[id.slice(7)])pageLesson(lookup[id.slice(7)],true);else if(id==='glossary')pageGlossary();else pageHome();if(returnTo&&returnTo!==id&&lookup[returnTo.replace(/^review-/,'')]){const bar=document.createElement('div');bar.className='crumb';bar.innerHTML='<a href="#'+returnTo+'">← Return to '+esc(lookup[returnTo.replace(/^review-/,'')].title)+'</a>';main.prepend(bar);}else if(returnTo===id)returnTo=null;window.scrollTo(0,0);if(pendingTermJump){const jump=pendingTermJump;pendingTermJump=null;if(jump.route===id)document.getElementById(jump.section)?.scrollIntoView({behavior:'instant'});}}
const logo=new Image();logo.onload=()=>{logo.alt='Vi-Bots Team 5167 logo';const mark=document.querySelector('.mark');mark.classList.add('has-logo');mark.replaceChildren(logo);};logo.src=team.logo;
// Preview-only mentor/testing control. Remove the header button for student rollout.
const resetButton=document.getElementById('mentor-reset');
if(resetButton)resetButton.onclick=()=>{
  if(!window.confirm('Reset all Academy lesson progress saved in this browser? This cannot be undone. Your robot code and Git repositories will not be changed.'))return;
  completed.clear();archivedCompleted.clear();lastLesson=null;
  try{localStorage.removeItem(key);localStorage.removeItem(resumeKey);storageOK=true;}
  catch{storageOK=false;window.alert('Progress was reset for this session, but browser storage could not be cleared. It may reappear on reload.');}
  returnTo=null;
  if(location.hash==='#home'||location.hash==='')render();
  else location.hash='#home';
};
window.addEventListener('hashchange',render);render();
})();

