"use strict";
(() => {
 const data=window.MusikDaten, modules=data.modules, $=id=>document.getElementById(id), root=$("music-root");
 // Add the teacher's recordings by module ID when supplied, for example:
 // ukulele: "audio/musik/01-ukulele.m4a"
 const recordings={};
 const strings=["G","C","E","A"], profile=()=>Rewards.active();
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 let unit=-1,task=0,picked=new Set(),fingering=[null,null,null,null],tries=0,finished=false,ticker=null;
 function read(key){try{return JSON.parse(localStorage.getItem(key)||"{}")||{};}catch{return {};}}
 const rewardKey=(m,t)=>"musik-v1-"+modules[m].id+"-"+t;
 function best(m,t){return Math.max(0,Math.min(3,Number(read("lernwelt-extra-rewards")[profile()]?.[rewardKey(m,t)])||0));}
 function stars(n,max=3){return '<span class="music-stars" aria-label="'+n+' von '+max+' Sternen">'+"★".repeat(n)+"☆".repeat(max-n)+'</span>';}
 function wallet(){$("music-wallet").textContent="⭐ "+Rewards.balance(profile())+" Sterne · Mein Avatar";}
 function cleanup(){root.querySelectorAll("audio").forEach(a=>a.pause());if(ticker!==null){clearInterval(ticker);ticker=null;}}
 function top(id){window.scrollTo?.({top:0,behavior:"instant"});$(id)?.focus?.({preventScroll:true});}
 function home(){
  cleanup();unit=-1;wallet();root.innerHTML='<h2 id="music-title" tabindex="-1">Wähle deinen Lernweg</h2><p><strong>So geht es:</strong> Erst entdecken. Dann üben. Du darfst immer nachlesen und die Bilder nutzen. Alle Lernwege sind frei wählbar. Für den Anfang starte bei 1.</p><div class="music-callout"><strong>Fällt dir das Lesen schwer?</strong><p>Die Texte sind kurz. Deine Lehrkraft ergänzt zu jedem Lernweg eine Aufnahme. Sobald sie da ist, kannst du die Erklärung anhören. Bis dahin kann dir jemand die kurzen Abschnitte vorlesen.</p></div><div class="music-grid">'+modules.map((m,i)=>'<button data-unit="'+i+'"><span aria-hidden="true">'+m.icon+'</span><strong>'+(i+1)+'. '+esc(m.title)+'</strong>'+stars(m.tasks.reduce((n,_,j)=>n+best(i,j),0),m.tasks.length*3)+'<small>'+m.tasks.filter((_,j)=>best(i,j)>0).length+' von '+m.tasks.length+' Aufgaben mit Sternen</small><span>Lernweg öffnen →</span></button>').join("")+'</div>';
  root.querySelectorAll("[data-unit]").forEach(b=>b.onclick=()=>open(Number(b.dataset.unit)));top("music-title");
 }
 function chordSVG(key,frets=data.chords[key].frets){
  const c=data.chords[key], description=strings.map((s,i)=>s+": "+(frets[i]===0?"offen":frets[i]===null?"noch nicht gewählt":"Bund "+frets[i])).join(", ");
  return '<svg viewBox="0 0 270 265" role="img" aria-label="'+esc(c.name+". "+description)+'"><title>'+esc(c.name)+'</title>'+strings.map((s,i)=>'<text x="'+(60+i*50)+'" y="22" text-anchor="middle" font-size="20">'+s+'</text>').join("")+'<path d="M60 70H210" stroke="#183e40" stroke-width="7"/>'+[1,2,3].map(n=>'<path d="M60 '+(70+n*50)+'H210" stroke="#8b9f95" stroke-width="2"/><text x="30" y="'+(50+n*50)+'" font-size="18">'+n+'</text>').join("")+strings.map((_,i)=>'<path d="M'+(60+i*50)+' 70V220" stroke="#183e40" stroke-width="2"/>').join("")+frets.map((n,i)=>n===null?'':n===0?'<circle cx="'+(60+i*50)+'" cy="46" r="8" fill="white" stroke="#183e40" stroke-width="2"/>':'<circle cx="'+(60+i*50)+'" cy="'+(45+n*50)+'" r="15" fill="#205f50"/><text x="'+(60+i*50)+'" y="'+(51+n*50)+'" text-anchor="middle" fill="white" font-size="16">'+c.fingers[i]+'</text>').join("")+'<text x="135" y="252" text-anchor="middle" font-size="15">Punkt = hier drücken</text></svg>';
 }
 function parts(){return '<svg class="parts" viewBox="0 0 380 460" role="img" aria-label="Ukulele von vorn: Kopf oben, Hals mit Bünden, Korpus mit Schallloch und vier Saiten."><rect data-part="kopf" x="158" y="18" width="64" height="90" rx="14" fill="#dba76c" stroke="#654b31" stroke-width="3"/><g stroke="#654b31" stroke-width="7"><path d="M158 42h-16m16 30h-16m80-30h16m-16 30h16"/></g><path data-part="korpus" d="M164 239C102 219 100 277 119 303C71 334 94 430 190 434C286 430 309 334 261 303C280 277 278 219 216 239Z" fill="#edc58f" stroke="#654b31" stroke-width="3"/><rect data-part="hals" x="166" y="108" width="48" height="164" fill="#a77747" stroke="#654b31" stroke-width="3"/><g data-part="bund" stroke="#e8e2d4" stroke-width="3">'+[133,157,181,205,229,252].map(y=>'<path d="M166 '+y+'H214"/>').join("")+'</g><circle data-part="loch" cx="190" cy="307" r="31" fill="#59452f" stroke="#654b31" stroke-width="3"/><rect x="156" y="380" width="68" height="10" fill="#654b31"/><g data-part="saite" stroke="#f6f6ee" stroke-width="2">'+[176,185,195,204].map(x=>'<path d="M'+x+' 42V384"/>').join("")+'</g></svg>';}
 const partInfo={kopf:"Am Kopf sitzen die Wirbel. Mit ihnen wird die Ukulele gestimmt.",hals:"Der Hals verbindet den Kopf mit dem Korpus.",bund:"Die Metallstreifen heißen Bünde. Ein Finger drückt die Saite im Feld kurz vor dem Streifen.",korpus:"Der große, hohle Teil heißt Korpus. Er hilft, den Klang hörbar zu machen.",loch:"Das runde Loch im Korpus heißt Schallloch.",saite:"Die vier Saiten schwingen, wenn du sie anzupfst."};
 function soundButton(name,label){return '<div><strong>'+label+'</strong><audio controls preload="none" src="audio/musik/'+name+'.wav" aria-label="'+label+' · Beispielklang vom Computer"></audio></div>';}
 function notes(){
  const kinds=[['Ganze Note','4 Schläge','<ellipse cx="30" cy="52" rx="14" ry="9" fill="white" stroke="#183e40" stroke-width="4"/>',4],['Halbe Note','2 Schläge','<ellipse cx="27" cy="55" rx="12" ry="8" fill="white" stroke="#183e40" stroke-width="3"/><path d="M38 55V12" stroke="#183e40" stroke-width="3"/>',2],['Viertelnote','1 Schlag','<ellipse cx="27" cy="55" rx="12" ry="8" fill="#183e40"/><path d="M38 55V12" stroke="#183e40" stroke-width="3"/>',1],['Achtelnote','½ Schlag','<ellipse cx="27" cy="55" rx="12" ry="8" fill="#183e40"/><path d="M38 55V12q23 12 8 28q8-15-8-18" stroke="#183e40" fill="#183e40" stroke-width="3"/>',.5]];
  return '<div class="music-note-cards">'+kinds.map(([name,duration,path,n])=>'<div class="music-note-card"><svg viewBox="0 0 65 75" role="img" aria-label="'+name+'">'+path+'</svg><strong>'+name+'</strong><p>'+duration+'</p><div class="duration" aria-hidden="true">'+Array.from({length:Math.ceil(n)},()=>'<span'+(n<1?' style="width:10px"':'')+'></span>').join("")+'</div></div>').join("")+'</div><p><strong>Eine Viertelpause = ein stiller Schlag.</strong> Eine halbe Pause = zwei stille Schläge. Eine ganze Pause füllt hier den ganzen Viervierteltakt. Eine Achtelpause dauert einen halben Viertelschlag.</p><p><strong>Taktstrich:</strong> 1 2 3 4 | 1 2 3 4 · <strong>Wiederholung:</strong> Beim Zeichen <b aria-label="Wiederholungszeichen">𝄇</b> spielst du den markierten Abschnitt noch einmal.</p>';
 }
 function visual(m){switch(m.visual){
  case 'parts':return '<div class="music-layout"><div>'+parts()+'</div><div><div class="music-answers">'+[['kopf','Kopf'],['hals','Hals'],['bund','Bünde'],['korpus','Korpus'],['loch','Schallloch'],['saite','Saiten']].map(([id,n])=>'<button data-part-button="'+id+'">'+n+'</button>').join("")+'</div><p id="part-description" role="status">Wähle einen Namen.</p></div></div>';
  case 'sound':return '<div class="music-layout"><div>'+soundButton('tief','Tiefer')+soundButton('hoch','Höher')+'</div><div>'+soundButton('leise','Leiser')+soundButton('laut','Lauter')+'</div></div>';
  case 'families':return '<div class="music-grid"><p>🪕 <strong>Ukulele:</strong> zupfen</p><p>🎻 <strong>Geige:</strong> mit dem Bogen streichen</p><p>🎹 <strong>Klavier:</strong> Hämmer schlagen Saiten an</p></div>';
  case 'journey':return '<ol><li><strong>Madeira:</strong> kleine Saiteninstrumente</li><li><strong>1879:</strong> Reise mit dem Schiff</li><li><strong>Hawaiʻi:</strong> Weiterentwicklung zur Ukulele</li></ol>';
  case 'world':return '<table class="music-table"><thead><tr><th>Beispiel</th><th>Region / Land</th><th>Spielweise</th></tr></thead><tbody>'+[['Rubab','Afghanistan','zupfen'],['Bağlama','Türkei','zupfen'],['Tambura / Tamburica','Kroatien','zupfen'],['Saw U','Thailand','mit Bogen streichen'],['Saz zum Sevdalinka-Lied','Bosnien und Herzegowina','Gesang begleiten']].map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  case 'people':return '<p><strong>Merke:</strong> Solo und Begleitung sind Aufgaben beim Spielen. Klassik, Rock und Pop sind Musikstile.</p>';
  case 'notes':return notes();
  case 'chords':return '<p>Die kleinen Zahlen in den Punkten nennen einen möglichen Finger: <strong>1 Zeigefinger · 2 Mittelfinger · 3 Ringfinger</strong>.</p><div class="chord-cards">'+Object.entries(data.chords).map(([key,c])=>'<section class="chord-card"><h3>'+c.name+'</h3>'+chordSVG(key)+soundButton('akkord-'+key,'Modellklang '+c.name)+'</section>').join("")+'</div><p>Die Modellklänge kommen vom Computer. Eine echte Ukulele klingt anders.</p>';
  case 'pulse':case 'play':return '<h3>Zählhelfer: vier Takte</h3><p>Die hohe Tonhöhe zeigt die Eins. <strong>Zähle und klopfe mit.</strong> Das ist eine Übung, kein Test deiner Reaktionszeit.</p><div class="actions"><label for="pulse-speed">Tempo <select id="pulse-speed"><option value="60">Langsam · 60</option><option value="80">Etwas schneller · 80</option></select></label><button id="pulse-start" class="primary">▶ Puls hören und sehen</button><button id="pulse-stop">Stopp</button></div><div class="beat-grid" aria-hidden="true">'+[1,2,3,4].map(n=>'<span id="beat-'+n+'">'+n+'</span>').join("")+'</div><p id="pulse-status" role="status">Ein Durchgang hat 16 Schläge.</p><audio id="pulse-player" preload="none"></audio><button id="pulse-practiced" disabled>Ich habe mitgezählt und geübt ✓</button><p id="pulse-reward" role="status"></p>';
  default:return '';
 }}
 function open(i){
  if(!modules[i])return;cleanup();unit=i;task=0;const m=modules[i];
  root.innerHTML='<h2 id="music-title" tabindex="-1">'+(i+1)+'. '+esc(m.title)+'</h2><section class="lesson music-learn"><h3>1. Entdecken und lernen</h3>'+m.learn.map(p=>'<p>'+p+'</p>').join("")+'<div class="music-narration">'+(recordings[m.id]?'<p><strong>🎧 Erklärung anhören</strong> – besonders hilfreich, wenn dir das Lesen schwerfällt.</p><audio controls preload="none" src="'+recordings[m.id]+'" aria-label="Erklärung deiner Lehrkraft"></audio>':'<p class="music-callout"><strong>🎧 Hilfe beim Lesen:</strong> Hier folgt die Aufnahme deiner Lehrkraft. Bis dahin kann dir jemand diese kurzen Abschnitte vorlesen.</p>')+'</div></section><section class="music-visual" aria-label="Mit Bildern und Klängen lernen">'+visual(m)+'</section><section class="lesson music-task"><h3>2. Jetzt bist du dran</h3><div id="music-task"></div></section><div class="music-lesson-nav"><button id="unit-back" '+(i===0?'disabled':'')+'>← Voriger Lernweg</button><button id="unit-next" class="primary">'+(i===modules.length-1?'Zur Musikübersicht →':'Nächster Lernweg →')+'</button></div>';
  $("unit-back").onclick=()=>open(i-1);$("unit-next").onclick=()=>i===modules.length-1?home():open(i+1);
  root.querySelectorAll('[data-part-button]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-part-button]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));root.querySelectorAll('[data-part]').forEach(x=>x.classList.toggle('active',x.dataset.part===b.dataset.partButton));$("part-description").textContent=partInfo[b.dataset.partButton];});
  root.querySelectorAll('audio').forEach(a=>a.onplay=()=>root.querySelectorAll('audio').forEach(other=>{if(other!==a)other.pause();}));
  if(m.visual==='pulse'||m.visual==='play')wirePulse();renderTask();wallet();top('music-title');
 }
 function wirePulse(){
  const a=$("pulse-player");let completed=false,run=0;
  function clear(){if(ticker!==null){clearInterval(ticker);ticker=null;}for(let n=1;n<=4;n++)$("beat-"+n).classList.remove('active');}
  $("pulse-start").onclick=()=>{
   const request=++run;a.pause();clear();const speed=Number($("pulse-speed").value);a.src='audio/musik/puls-'+speed+'.wav';a.currentTime=0;$("pulse-status").textContent='Zähle mit: 1, 2, 3, 4. Klopfe gleichmäßig auf dein Bein.';
   a.play().then(()=>{if(request!==run||a.paused||unit<0||$("pulse-player")!==a)return;clear();ticker=setInterval(()=>{const beat=Math.min(15,Math.floor(a.currentTime*speed/60));for(let n=1;n<=4;n++)$("beat-"+n).classList.toggle('active',n===beat%4+1);},80);}).catch(()=>{$("pulse-status").textContent='Der Ton konnte nicht starten. Tippe noch einmal auf den Start-Button.';});
  };
  a.onended=()=>{run++;clear();completed=true;$("pulse-practiced").disabled=false;$("pulse-status").textContent='✓ Vier Takte sind vorbei. Hast du gleichmäßig mitgezählt? Du kannst noch einmal üben.';};
  $("pulse-stop").onclick=()=>{run++;a.pause();clear();$("pulse-status").textContent='Gestoppt. Du kannst neu beginnen.';};
  a.onerror=()=>{clear();$("pulse-status").textContent='Der Beispielklang konnte nicht geladen werden. Versuche es noch einmal.';};
  $("pulse-practiced").onclick=()=>{if(!completed)return;Rewards.extra(profile(),'musik-praxis-v1-'+modules[unit].id,1);wallet();$("pulse-practiced").disabled=true;$("pulse-reward").textContent='✓ Ein Übungsstern fürs Mitmachen. Du prüfst dein Mitspielen selbst. Dein bester Stand zählt einmal.';};
 }
 function renderTask(focus=false){
  picked=new Set();fingering=[null,null,null,null];tries=0;finished=false;const q=modules[unit].tasks[task];
  $("music-task").innerHTML='<p>Aufgabe '+(task+1)+' von '+modules[unit].tasks.length+'</p><h2 id="music-question" tabindex="-1">'+esc(q.q)+'</h2>'+(q.kind==='chord'?'<div class="music-chord-input">'+strings.map((s,i)=>'<div><strong>Saite '+s+'</strong>'+[0,1,2,3].map(n=>'<button data-string="'+i+'" data-fret="'+n+'" aria-pressed="false">'+(n===0?'offen':'Bund '+n)+'</button>').join("")+'</div>').join("")+'</div>':'<div class="music-answers">'+q.options.map((o,i)=>'<button data-option="'+i+'" aria-pressed="false">'+esc(o)+'</button>').join("")+'</div>')+'<div class="actions"><button id="music-check" class="primary">Prüfen ✓</button><button id="music-tip" aria-controls="music-hint" aria-expanded="false">💡 Tipp öffnen</button></div><div id="music-hint" class="music-callout" hidden><p>'+esc(q.hint)+'</p><button id="music-close-tip">✕ Tipp schließen</button></div><p id="music-feedback" class="music-status" role="status">'+(q.kind==='multi'?'Du kannst mehrere Antworten wählen. Tippe noch einmal, um eine Auswahl zu entfernen.':'Du hast drei Versuche. Eine leere Auswahl zählt nicht.')+'</p><div id="music-solution"></div><p id="music-task-stars">Bester Stand: '+stars(best(unit,task))+'</p><div class="actions"><button id="music-task-back" '+(task===0?'disabled':'')+'>← Zurück</button><button id="music-task-next" class="primary">'+(task===modules[unit].tasks.length-1?'Lernweg abschließen →':'Weiter →')+'</button></div>';
  $("music-task").querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{if(finished)return;const n=Number(b.dataset.option);if(q.kind==='multi'){if(picked.has(n))picked.delete(n);else picked.add(n);}else picked=new Set([n]);$("music-task").querySelectorAll('[data-option]').forEach(x=>x.setAttribute('aria-pressed',String(picked.has(Number(x.dataset.option)))));});
  $("music-task").querySelectorAll('[data-string]').forEach(b=>b.onclick=()=>{if(finished)return;fingering[Number(b.dataset.string)]=Number(b.dataset.fret);$("music-task").querySelectorAll('[data-string]').forEach(x=>x.setAttribute('aria-pressed',String(fingering[Number(x.dataset.string)]===Number(x.dataset.fret))));});
  $("music-check").onclick=check;
  const close=()=>{$("music-hint").hidden=true;$("music-tip").setAttribute('aria-expanded','false');$("music-tip").textContent='💡 Tipp öffnen';};
  $("music-tip").onclick=()=>{if(!$("music-hint").hidden){close();return;}$("music-hint").hidden=false;$("music-tip").setAttribute('aria-expanded','true');$("music-tip").textContent='✕ Tipp schließen';};$("music-close-tip").onclick=()=>{close();$("music-tip").focus();};
  $("music-task-back").onclick=()=>{if(task>0){task--;renderTask(true);}};
  $("music-task-next").onclick=()=>{if(task<modules[unit].tasks.length-1){task++;renderTask(true);}else finish();};
  if(focus){$("music-question").scrollIntoView?.({block:'start',behavior:'instant'});$("music-question").focus?.({preventScroll:true});}
 }
 function check(){
  if(finished)return;const q=modules[unit].tasks[task],f=$("music-feedback"),expected=q.kind==='multi'?q.right:[q.right];
  if(q.kind==='chord'?fingering.some(n=>n===null):picked.size===0){f.textContent=q.kind==='chord'?'Wähle für jede der vier Saiten eine Stelle.':'Wähle zuerst eine Antwort.';f.className='music-status';return;}
  const correct=q.kind==='chord'?fingering.every((n,i)=>n===data.chords[q.chord].frets[i]):picked.size===expected.length&&expected.every(i=>picked.has(i));tries++;
  f.className='music-status '+(correct?'good':'bad');
  if(!correct&&tries<3){f.textContent='✗ Noch nicht richtig. Du kannst es noch einmal versuchen. Schau ins Lernbild oder öffne den Tipp. Versuch '+tries+' von 3.';return;}
  finished=true;const n=correct?4-tries:0;if(n)Rewards.extra(profile(),rewardKey(unit,task),n);
  f.textContent=(correct?'✓ Richtig! ':'Nach drei Versuchen: Schau dir die Lösung an. ')+q.explain;
  $("music-solution").innerHTML=q.kind==='chord'?chordSVG(q.chord):'<p><strong>Passende Antwort:</strong> '+expected.map(i=>esc(q.options[i])).join(' · ')+'</p>';
  $("music-task").querySelectorAll('[data-option]').forEach(b=>{b.disabled=true;if(expected.includes(Number(b.dataset.option)))b.classList.add('good');else if(picked.has(Number(b.dataset.option)))b.classList.add('bad');});
  $("music-task").querySelectorAll('[data-string]').forEach(b=>b.disabled=true);$("music-check").disabled=true;
  $("music-task-stars").innerHTML='Diese Runde: '+stars(n)+'<br>Bester Stand: '+stars(best(unit,task));wallet();
 }
 function finish(){
  const m=modules[unit],n=m.tasks.reduce((s,_,i)=>s+best(unit,i),0);
  $("music-task").innerHTML='<h2 id="music-question" tabindex="-1">Lernweg bearbeitet!</h2><p>'+stars(n,m.tasks.length*3)+'</p><p>Dein bester Stand: '+n+' von '+m.tasks.length*3+' Sternen. Wenn du Aufgaben übersprungen hast, kannst du sie noch üben.</p><div class="actions"><button id="music-repeat">Aufgaben noch einmal</button><button id="music-finish-home" class="primary">Weiter zur Musikübersicht →</button></div>';
  $("music-repeat").onclick=()=>{task=0;renderTask(true);};$("music-finish-home").onclick=home;$("music-question").focus();
 }
 $("music-home").onclick=home;window.addEventListener('pagehide',cleanup);home();
})();
