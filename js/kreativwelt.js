(() => {
  "use strict";
  const W=48,H=20,T=24, key="lernwelt-creative-board-v1-"+Rewards.active(), profile=Rewards.active();
  const materials={
    grass:["Gras","#69a94d"],soil:["Erde","#966243"],wood:["Holz","#af793d"],stone:["Stein","#889296"],
    glass:["Glas","#9ed8e8"],leaf:["Blätter","#3d884d"],plank:["Bretter","#d5a467"],
    brick:["Ziegel","#bf6654"],path:["Kies","#b3a68e"],sand:["Sand","#e7c37a"],water:["Wasser","#4b9dcb"],
    snow:["Schnee","#f4f9ff"],ice:["Eis","#9fcedf"],slate:["Schiefer","#536475"],
    metal:["Eisen","#b8b8ba"],gold:["Gold","#eac250"],magic:["Sternenstein","#7160af"],lamp:["Leuchtblock","#f29653"],
  };
  const sprites={
    tree:["Baum",[".lll.","lllll","lllll",".lwl.","..w.."]],
    flower:["Blume",[".r.","ryr",".r.",".l."]],
    cabin:["Hütte",["..rr..",".rrrr.","rrrrrr",".wwww.",".gwbg.",".wwbw."]],
    bridge:["Brücke",["..bbbb..",".bbbbbb.","bbq..qbb","qq....qq"]],
    boat:["Boot",["...s...","..ss...","..ss...","wwwwwww",".wwwww."]],
    pine:["Tanne",["..l..",".lll.",".lll.","lllll","..w.."]],
    tower:["Burgturm",["s.s.s","sssss",".sbs.",".sss.",".sgs.",".sss.",".sbs."]],
    rocket:["Rakete",["..a..",".aaa.",".aga.",".aaa.","raaar","..y.."]],
  };
  const ink={l:"#3d884d",w:"#a8733d",r:"#b9524c",b:"#765035",q:"#d1a063",g:"#c2e9ee",y:"#ffd35e",s:"#aeb8bf",a:"#ece8f0"};
  const landscapes={
    meadow:["Sonnenwiese","#85c8ed","#dcf4fb","#91bb8b","#628e63","#95bb54","#6b9c47","#fff0a0"],
    forest:["Waldtal","#8ab9cc","#e3eee2","#628c83","#397456","#649753","#4b7c47","#ffeab0"],
    coast:["Küste","#7bc4e7","#e0f6ff","#8cc1ca","#58a9c2","#e4c175","#d2ab5d","#fff3b7"],
    winter:["Winterberge","#9bbad8","#eff7ff","#c4d9e8","#8eacc3","#e6eef4","#c7dbe5","#fff5d5"],
    castle:["Abendland","#ce8690","#ffe0a2","#ae919f","#746d85","#799366","#536c51","#fff3b8"],
    stars:["Sternennacht","#252451","#63709d","#62628a","#42496e","#557263","#37594d","#ede5ff"],
  };
  const starter={grass:44,soil:40,wood:26,stone:26,glass:12,tree:3,flower:5};
  const packs={
    forest:{name:"Waldwerkstatt",note:"Bretter, Blätter, Bäume und das Waldtal.",stock:{wood:30,plank:40,leaf:25,tree:4,flower:4}},
    village:{name:"Dorfbaustelle",note:"Ziegel, Kies, Glas, Hütten und Brücken.",stock:{brick:55,path:35,glass:25,cabin:3,bridge:2}},
    coast:{name:"Hafen und Strand",note:"Sand, Wasser, Boote und die Küste.",stock:{sand:55,water:45,plank:40,boat:4,bridge:2}},
    winter:{name:"Winterdorf",note:"Schnee, Eis, Tannen und Winterberge.",stock:{snow:60,ice:45,wood:40,pine:5,cabin:2}},
    castle:{name:"Burg der Baumeister",note:"Schiefer, Eisen, Gold, Burgtürme und das Abendland.",stock:{slate:95,metal:50,gold:24,stone:55,tower:4}},
    stars:{name:"Sternenbasis",note:"Sternensteine, Leuchtblöcke, Raketen und die Sternennacht.",stock:{magic:85,lamp:60,glass:55,metal:45,rocket:4}},
  };
  const $=id=>document.getElementById(id);
  const scene=$("scene"), viewport=$("viewport"), ctx=scene.getContext("2d",{alpha:false});
  const board=readBoard();
  let selected="grass", tool="build", tab="materials", grid=false, zoom=0, large=false, hover=null;
  let owned=[], limits={}, placed={}, used={}, past=[], future=[], gesture=null, stash={}, tileCache=new Map();
  function readBoard(){
    try {const b=JSON.parse(localStorage.getItem(key));if(b&&Array.isArray(b.items))return {theme:b.theme,items:b.items.slice(0,W*H)};} catch {}
    return {theme:"meadow",items:[]};
  }
  function save() {
    try { localStorage.setItem(key,JSON.stringify({theme:board.theme,items:Object.entries(placed).map(([p,id])=>[Number(p),id])}));return true; }
    catch {status("Dein Browser konnte den Bauplatz nicht speichern.");return false;}
  }
  function isTheme(id){return id==="meadow"||owned.includes(id)&&Object.hasOwn(landscapes,id);}
  function updateLimits(){
    owned=Rewards.creativeOwned(profile);
    limits={...starter};
    for(const id of owned)for(const [part,n] of Object.entries(packs[id].stock))limits[part]=(limits[part]||0)+n;
  }
  function size(id){return sprites[id]?[sprites[id][1][0].length,sprites[id][1].length]:[1,1];}
  function footprint(pos,id){
    const x=pos%W,y=Math.floor(pos/W),[w,h]=size(id);
    if(!Number.isInteger(pos)||pos<0||x+w>W||y+h>H)return [];
    return Array.from({length:h},(_,j)=>Array.from({length:w},(_,i)=>pos+j*W+i)).flat();
  }
  function put(pos,id){
    placed[pos]=id;used[id]=(used[id]||0)+1;
    for(const cell of footprint(pos,id))stash[cell]=pos;
  }
  function take(pos,id){
    delete placed[pos];used[id]--;
    for(const cell of footprint(pos,id))delete stash[cell];
  }
  function available(id){return (limits[id]||0)-(used[id]||0);}
  function canPut(pos,id){
    if(available(id)<1)return false;
    const footprintCells=footprint(pos,id);
    return footprintCells.length>0&&footprintCells.every(cell=>stash[cell]===undefined);
  }
  function load(items){
    placed={}; used={}; stash={};
    for(const item of items){
      if(!Array.isArray(item))continue;
      const [pos,id]=item;
      if(Object.hasOwn(limits,id)&&canPut(pos,id))put(pos,id);
    }
  }
  const status=text=>{$("build-status").textContent=text;};
  const label=id=>materials[id]?.[0]||sprites[id]?.[0]||"";
  function dollars(id){const p=Rewards.creativePacks[id];return p.cost+" ⭐";}
  function wallet(){
    $("earned").textContent=Rewards.earned(profile)+" ⭐";
    $("spent").textContent=Rewards.spent(profile)+" ⭐";
    $("balance").textContent=Rewards.balance(profile)+" ⭐";
  }
  function node(tag,text){const el=document.createElement(tag);if(text)el.textContent=text;return el;}
  function pick(id,text,toggle,onClick,paint){
    const b=node("button");b.type="button";b.className="swatch";
    b.setAttribute("aria-pressed",String(toggle));
    const sw=node("i");sw.style.backgroundColor=paint;sw.setAttribute("aria-hidden","true");
    const span=node("span",id);if(text)span.append(node("small",text));
    b.append(sw,span);b.addEventListener("click",onClick);return b;
  }
  function panel(){
    const target=$("build-panel");
    const keepScroll=target.scrollTop;
    const focused=target.contains(document.activeElement)?document.activeElement.dataset.focus:"";
    target.replaceChildren();
    for(const b of document.querySelectorAll("[data-tab]"))b.setAttribute("aria-pressed",String(b.dataset.tab===tab));
    if(tab==="shop"){
      const earned=Rewards.earned(profile), balance=Rewards.balance(profile);
      target.append(node("h2","Sternenladen"),node("p","Die Pakete gehören dir nach dem Kauf für immer. Größere Pakete brauchen mehr insgesamt verdiente Sterne."));
      for(const [id,p] of Object.entries(packs)){
        const box=node("article");box.className="build-pack";
        box.append(node("h3",p.name),node("p",p.note));
        const {cost,goal}=Rewards.creativePacks[id];
        if(owned.includes(id))box.append(node("p","✓ In deinem Lager"));
        else {
          const missing=Math.max(0,goal-earned), short=Math.max(0,cost-balance);
          box.append(node("p",missing?"Ziel: "+goal+" verdiente Sterne. Noch "+missing+" bis zum Ziel.":short?"Es fehlen "+short+" verfügbare Sterne.":"Du kannst das Paket jetzt kaufen."));
          const b=node("button",dollars(id)+" · Paket kaufen");b.type="button";b.dataset.focus=id;
          b.setAttribute("aria-label",p.name+" für "+cost+" Sterne kaufen");
          b.disabled=missing>0||short>0;
          b.addEventListener("click",()=>{
            if(!Rewards.buyCreative(profile,id)){status("Der Kauf hat nicht geklappt. Prüfe deinen Sternestand.");wallet();panel();return;}
            updateLimits();wallet();panel();instructions();
            status(p.name+" ist jetzt freigeschaltet. Schau ins Lager!");
          });
          box.append(b);
        }
        target.append(box);
      }
    } else {
      target.append(node("h2",{materials:"Baumaterial",objects:"Bauwerke und Natur",themes:"Hintergrund wechseln"}[tab]));
      target.append(node("p",tab==="themes"?"Deine Bauten bleiben beim Wechsel stehen.":tab==="objects"?"Tippe auf die Stelle für die linke obere Ecke.":"Wähle einen Block aus deinem Lager."));
      const list=node("div");list.className="build-list";
      if(tab==="themes"){
        for(const [id,[name,sky]] of Object.entries(landscapes)){
          const unlocked=isTheme(id);
          const b=pick(name,unlocked?"":"Im Laden",board.theme===id,()=>{
            if(!unlocked){tab="shop";panel();return;}
            if(board.theme===id)return;
            remember({beforeTheme:board.theme,afterTheme:id});board.theme=id;sync();
            status("Landschaft: "+name+".");
          },sky);b.dataset.focus=id; list.append(b);
        }
      } else {
        const collection=tab==="objects"?sprites:materials;
        for(const [id,[name,color]] of Object.entries(collection)){
          if(!limits[id])continue;
          const count=available(id), b=pick(name,count+" frei",tool==="build"&&selected===id,()=>{
            selected=id;setTool("build");
          },tab==="objects"?"#87ad70":color);
          b.dataset.focus=id;list.append(b);
        }
      }
      target.append(list);
    }
    target.scrollTop=keepScroll;
    if(focused)target.querySelector('[data-focus="'+focused+'"]:not(:disabled)')?.focus({preventScroll:true});
  }
  function instructions(){
    $("tool-hint").textContent=tool==="pan"?"Ziehe, um den Bauplatz zu verschieben.":tool==="erase"?"Tippe auf etwas, um es abzubauen. Es kommt zurück ins Lager.":label(selected)+" · "+available(selected)+" im Lager. Tippe auf einen freien Platz.";
    $("undo").disabled=!past.length;$("redo").disabled=!future.length;
  }
  function setTool(mode){
    if(gesture)return;
    tool=mode;scene.dataset.tool=mode;
    for(const id of ["build","erase","pan"])$(id).setAttribute("aria-pressed",String(mode===id));
    panel();instructions();draw();
  }
  function remember(move){
    past.push(move);if(past.length>120)past.shift();future=[];
  }
  function sync(){
    save();panel();instructions();draw();
  }
  function history(repeat){
    if(gesture)return;
    const from=repeat?future:past,to=repeat?past:future;
    if(!from.length)return;
    const move=from.pop();
    if(move.beforeTheme)board.theme=repeat?move.afterTheme:move.beforeTheme;
    else {
      const add=repeat?move.add:!move.add;
      for(const [pos,id] of move.items)(add?put:take)(pos,id);
    }
    to.push(move);status(repeat?"Wiederhergestellt.":"Rückgängig gemacht.");sync();
  }
  function edit(pos,move){
    if(tool==="erase"){
      const anchor=stash[pos];
      if(anchor===undefined)return false;
      const id=placed[anchor];take(anchor,id);move.items.push([anchor,id]);return true;
    }
    if(!canPut(pos,selected))return false;
    put(pos,selected);move.items.push([pos,selected]);return true;
  }
  function commit(move){
    if(move.items.length){
      remember(move);
      status(move.add?"Gebaut!":"Abgebaut und ins Lager gelegt.");
      sync();
    }else if(move.add){
      status(available(selected)<1?"Das Material ist gerade aufgebraucht. Wähle anderes Material oder baue etwas ab.":"Dort ist nicht genug Platz. Probiere eine freie Stelle.");
    } else status("Hier gibt es nichts zum Abbauen.");
  }
  function blockTile(id){
    if(tileCache.has(id))return tileCache.get(id);
    const tile=node("canvas");tile.width=T;tile.height=T;
    const g=tile.getContext("2d");
    g.fillStyle=materials[id][1];g.fillRect(0,0,T,T);
    if(id==="brick"||id==="plank"){
      g.fillStyle="#42231b35";
      for(let y=5;y<T;y+=6){g.fillRect(0,y,T,1);if(id==="brick")g.fillRect(y%4*3+5,y-5,1,6);}
    } else if(id==="glass"||id==="ice"||id==="water"){
      g.fillStyle="#ffffff55";g.fillRect(3,5,8,2);g.fillRect(11,3,6,2);g.fillRect(14,15,7,2);
    } else {
      for(let i=0;i<15;i++){
        g.fillStyle=i%2?"#0000001f":"#ffffff34";
        g.fillRect((i*71+i*i*3)%22,(i*31+i*i*9)%21,i%4+1,2);
      }
    }
    g.fillStyle="#ffffff38";g.fillRect(0,0,T,1);g.fillRect(0,0,1,T);
    g.fillStyle="#00000032";g.fillRect(0,T-1,T,1);g.fillRect(T-1,0,1,T);
    tileCache.set(id,tile);return tile;
  }
  function rect(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
  function hills(color,baseline,peaks){
    for(let i=0;i<W;i++){
      const n=peaks.reduce((max,[center,height,spread])=>Math.max(max,height-Math.floor(Math.abs(i-center)*height/spread)),0);
      rect(color,i*T,baseline-n*12,T,n*12+82);
    }
  }
  function draw(){
    const theme=isTheme(board.theme)?board.theme:"meadow";
    const [,sky,light,back,front,land,shadow,sun]=landscapes[theme];
    const g=ctx.createLinearGradient(0,0,0,scene.height);
    g.addColorStop(0,sky);g.addColorStop(.85,light);
    rect(g,0,0,scene.width,scene.height);
    rect(sun,902,58,50,53);rect(sun,894,66,66,37);rect(sun,910,49,34,72);
    if(theme==="stars"){
      for(let i=1;i<35;i++)rect(i%4===0?"#ffe09a":"#ffffffb0",(i*133+i*i*41)%1144,(i*117+i*i*7)%230,i%3+2,i%3+2);
    } else {
      for(const [x,y] of [[100,67],[350,115],[650,51],[1000,123]]){
        rect("#ffffff75",x,y,93,13);rect("#ffffffaa",x+13,y-12,54,24);rect("#ffffff83",x-18,y+12,125,8);
      }
    }
    hills(back,338,[[4,8,11],[17,6,9],[29,10,12],[43,8,11]]);
    hills(front,386,[[0,6,11],[13,5,14],[34,7,13],[47,4,11]]);
    for(let x=0;x<W;x++){
      const h=(x<8?1:x>35?1:0)+(x%12<3?1:0);
      const y=390-h*8;
      rect(land,x*T,y,T,scene.height-y);
      rect(shadow,x*T,y+12,T,4);
      for(let j=0;j<4;j++)rect("#18221712",x*T+(j*13+x*7)%20,y+22+(j*17+x)%64,4,2);
    }
    if(theme==="coast")rect("#6fb8ce",0,351,scene.width,29);
    for(const [raw,id] of Object.entries(placed)){
      const pos=Number(raw), x=pos%W*T, y=Math.floor(pos/W)*T;
      if(materials[id])ctx.drawImage(blockTile(id),x,y);
      else {
        for(const [j,row] of sprites[id][1].entries()){
          for(let i=0;i<row.length;i++){
            const c=ink[row[i]];if(!c)continue;
            rect(c,x+i*T,y+j*T,T,T);
            rect("#ffffff27",x+i*T,y+j*T,T,2);
            rect("#00000024",x+i*T+T-2,y+j*T,2,T);
          }
        }
      }
    }
    if(grid){
      ctx.beginPath();ctx.strokeStyle="#1835224a";ctx.lineWidth=1;
      for(let x=0;x<=W;x++){ctx.moveTo(x*T+.5,0);ctx.lineTo(x*T+.5,scene.height);}
      for(let y=0;y<=H;y++){ctx.moveTo(0,y*T+.5);ctx.lineTo(scene.width,y*T+.5);}
      ctx.stroke();
    }
    if(hover!==null&&tool!=="pan"){
      const anchor=tool==="erase"?(stash[hover]??hover):hover;
      const [w,h]=size(tool==="erase"?placed[anchor]:selected);
      ctx.strokeStyle="#122c24";ctx.lineWidth=4;
      ctx.strokeRect(anchor%W*T+2,Math.floor(anchor/W)*T+2,w*T-4,h*T-4);
      ctx.strokeStyle="#ffffff";ctx.lineWidth=2;
      ctx.strokeRect(anchor%W*T+2,Math.floor(anchor/W)*T+2,w*T-4,h*T-4);
    }
  }
  function pointerCell(e){
    const r=scene.getBoundingClientRect();
    const x=Math.floor((e.clientX-r.left)/r.width*W), y=Math.floor((e.clientY-r.top)/r.height*H);
    return x>=0&&x<W&&y>=0&&y<H?y*W+x:null;
  }
  function trace(a,b,move){
    if(a===null)a=b;
    const x=a%W,y=Math.floor(a/W),dx=b%W-x,dy=Math.floor(b/W)-y,n=Math.max(Math.abs(dx),Math.abs(dy),1);
    for(let i=0;i<=n;i++)edit((y+Math.round(dy*i/n))*W+x+Math.round(dx*i/n),move);
  }
  scene.addEventListener("pointerdown",e=>{
    if(e.button!==0||gesture)return;
    e.preventDefault();
    scene.setPointerCapture(e.pointerId);
    const cell=pointerCell(e);
    gesture={id:e.pointerId,mode:tool,startX:e.clientX,startY:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,
      last:cell,move:{add:tool==="build",items:[]}};
    if(tool!=="pan"&&cell!==null)edit(cell,gesture.move);
    hover=cell;draw();
  });
  scene.addEventListener("pointermove",e=>{
    if(gesture&&gesture.id!==e.pointerId)return;
    const cell=pointerCell(e);hover=cell;
    if(gesture?.mode==="pan"){
      viewport.scrollLeft=gesture.left+gesture.startX-e.clientX;viewport.scrollTop=gesture.top+gesture.startY-e.clientY;
    } else if(gesture&&cell!==null&&cell!==gesture.last){
      if(gesture.mode==="erase"||!sprites[selected])trace(gesture.last,cell,gesture.move);
      gesture.last=cell;
    }
    draw();
  });
  function finish(e){
    if(!gesture||gesture.id!==e.pointerId)return;
    const old=gesture;gesture=null;
    if(old.mode!=="pan")commit(old.move);
    if(e.pointerType!=="mouse")hover=null;
    draw();
  }
  for(const name of ["pointerup","pointercancel","lostpointercapture"])scene.addEventListener(name,finish);
  scene.addEventListener("pointerleave",()=>{if(!gesture){hover=null;draw();}});
  scene.addEventListener("focus",()=>{if(hover===null)hover=10*W+Math.floor(W/2);draw();});
  scene.addEventListener("blur",()=>{if(!gesture){hover=null;draw();}});
  scene.addEventListener("keydown",e=>{
    if(hover===null)hover=10*W+Math.floor(W/2);
    let x=hover%W,y=Math.floor(hover/W);
    switch(e.key){
      case "ArrowUp":y--;break;case "ArrowDown":y++;break;
      case "ArrowLeft":x--;break;case "ArrowRight":x++;break;
      case " ":case "Enter":{
        e.preventDefault();
        if(tool!=="pan"){const move={add:tool==="build",items:[]};edit(hover,move);commit(move);}
        return;
      }
      default:return;
    }
    e.preventDefault();
    x=Math.max(0,Math.min(W-1,x));y=Math.max(0,Math.min(H-1,y));hover=y*W+x;
    const col=(x+.5)/W*scene.clientWidth,row=(y+.5)/H*scene.clientHeight;
    if(col<viewport.scrollLeft||col>viewport.scrollLeft+viewport.clientWidth)viewport.scrollLeft=col-viewport.clientWidth/2;
    if(row<viewport.scrollTop||row>viewport.scrollTop+viewport.clientHeight)viewport.scrollTop=row-viewport.clientHeight/2;
    draw();
  });
  for(const id of ["build","erase","pan"])$(id).addEventListener("click",()=>setTool(id));
  $("undo").addEventListener("click",()=>history(false));
  $("redo").addEventListener("click",()=>history(true));
  $("grid").addEventListener("click",()=>{grid=!grid;$("grid").setAttribute("aria-pressed",String(grid));draw();});
  $("zoom").addEventListener("click",()=>{
    zoom=(zoom+1)%3;scene.style.setProperty("--scene-width",["100%","150%","220%"][zoom]);
    $("zoom").textContent=["＋ Zoom","＋ Zoom 150 %","− Zoom 220 %"][zoom];
    if(zoom===0)viewport.scrollTo(0,0);
  });
  function full(){
    large=!large;document.body.classList.toggle("builder-large",large);
    $("full").setAttribute("aria-pressed",String(large));$("full").textContent=large?"✕ Verkleinern":"⛶ Groß";
  }
  $("full").addEventListener("click",full);
  document.addEventListener("keydown",e=>{if(large&&e.key==="Escape")full();});
  for(const b of document.querySelectorAll("[data-tab]"))b.addEventListener("click",()=>{tab=b.dataset.tab;panel();$("build-panel").scrollTop=0;});
  window.addEventListener("storage",e=>{
    if(e.key===key&&!gesture){
      const current=readBoard();
      load(current.items);board.theme=isTheme(current.theme)?current.theme:"meadow";
      past=[];future=[];draw();
    }
    updateLimits();wallet();panel();instructions();
  });
  window.addEventListener("pageshow",()=>{updateLimits();wallet();panel();instructions();});
  updateLimits();load(board.items);if(!isTheme(board.theme))board.theme="meadow";wallet();setTool("build");
})();
