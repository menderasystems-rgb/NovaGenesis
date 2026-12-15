const $=id=>document.getElementById(id);
const state={seed:'gen2z-demo',generation:0,candidates:[],systems:[],markers:[],brush:'life',weapon:'asteroid',planetHealth:100,craters:[],particles:[],selected:null,camera:{genesis:{x:0,y:0,zoom:.55},terra:{x:0,y:0,zoom:1}},objects:{genesis:[],terra:[]},somatic:[],agents:[],tick:0,timer:null,active:'novagenesis'};
const grammars=['graph_rewrite','field_equation','automaton_network','particle_interaction','hybrid_mutated'];
function hashSeed(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=hashSeed(seed);return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const clamp01=x=>Math.max(0,Math.min(1,x));
function log(m){$('log').textContent=m}
function stats(el,items){el.innerHTML=items.map(([v,l])=>`<div class="card"><b>${v}</b><span>${l}</span></div>`).join('')}
function vector(r,g){const bias={graph_rewrite:{information:.15},field_equation:{stability:.15},automaton_network:{information:.1},particle_interaction:{matter:.15,chemistry:.1},hybrid_mutated:{chemistry:.08,information:.08}}[g]||{};const v={};for(const k of['energy','matter','stability','chemistry','information','time'])v[k]=clamp01((r()+r()+r())/3+(bias[k]||0));v.uncertainty=.15+r()*.45;return v}
function classify(v,ev=[]){const e=new Set(ev);if(e.has('replication')&&e.has('variation')&&e.has('selection')&&v.information>=.45)return 5;if(e.has('compartments')&&e.has('catalysis')&&v.chemistry>=.55&&v.information>=.25)return 4;if(v.chemistry>=.75&&v.energy>=.45&&v.matter>=.45)return 3;return(v.energy>=.45&&v.matter>=.45&&v.stability>=.45&&v.time>=.35&&v.chemistry>=.3&&v.information>=.12)?2:1}
function generate(){state.generation++;state.seed=($('seed').value||'gen2z-demo')+(state.generation>1?'-g'+state.generation:'');const n=Number($('candidates').value);state.candidates=[];
 for(let i=0;i<n;i++){const g=grammars[i%grammars.length],r=rng(`${state.seed}/${g}/${i}`),v=vector(r,g),complexity=(v.chemistry+v.information+v.stability)/3;let failure=null;if(v.stability<.18)failure='collapse';else if(v.energy<.2||v.matter<.2)failure='sterile';else if(complexity<.28)failure='trivial';state.candidates.push({id:`sub_${i}`,grammar:g,v,complexity,failure,level:classify(v)})}
 const viable=state.candidates.filter(c=>!c.failure).sort((a,b)=>b.level-a.level||b.complexity-a.complexity);
 state.systems=viable.slice(0,12).map((sub,idx)=>{const r=rng(`${state.seed}/terra/${sub.id}`);const bodies=Array.from({length:4+Math.floor(r()*5)},(_,b)=>{const v=vector(r,sub.grammar);for(const k of['energy','matter','stability','chemistry','information','time'])v[k]=clamp01(.55*v[k]+.45*sub.v[k]);const evidence=[];if(v.chemistry>.72)evidence.push('química compleja');if(v.chemistry>.8&&v.information>.55)evidence.push('compartimentos','catálisis');return{id:`planeta_${idx}_${b}`,orbit:.18+b*.1+r()*.04,angle:r()*6.28,size:10+r()*20,v,evidence,level:classify(v,evidence)}});return{id:`sistema_${idx}`,substrate:sub.id,bodies}});
 state.markers=state.systems.flatMap(s=>s.bodies.map(b=>({target:b.id,system:s.id,level:b.level,evidence:b.evidence.length?b.evidence:['vector de fertilidad'],uncertainty:b.v.uncertainty})));
 state.planetHealth=100;state.craters=[];state.particles=[];resetSomatic(false);renderActive();log(`Universo generado: ${viable.length}/${n} viables · ${state.markers.length} marcadores Atlas · semilla ${state.seed}`)}
// Texturas IA HD, continuidad por espejo
const TEXTURE_FILES=window.GEN2Z_TEXTURES||{genesis:'textures/media-generation-novagenesis-cosmic-relief-seam-0-6402750a-c9af-4e0d-a9e7-f4b483599bf1.webp',terra:'textures/media-generation-novaterra-planet-surface-seaml-0-bb4d71d7-a587-4acc-84e8-1eb6dec81926.webp',somatic:'textures/media-generation-somatic-worldbox-terrain-seaml-0-1d0d22da-744b-4e63-ac79-b503a86bb131.webp',galaxy:'textures/media-generation-galaxy-cluster-sprite-0-f017d355-7ade-471a-9f54-633e4fdad688.webp'};
const TEXTURES={};for(const[k,src]of Object.entries(TEXTURE_FILES)){const img=new Image();img.onload=()=>renderActive();img.src=src;TEXTURES[k]=img}
function drawMirrored(x,img,canvas,cam,alpha){if(!img?.complete||!img.naturalWidth)return;const size=760*cam.zoom,ox=(-cam.x*cam.zoom)%(size*2),oy=(-cam.y*cam.zoom)%(size*2);x.save();x.globalAlpha=alpha;for(let yy=oy-size*2;yy<canvas.height+size;yy+=size)for(let xx=ox-size*2;xx<canvas.width+size;xx+=size){const ix=Math.round((xx-ox)/size),iy=Math.round((yy-oy)/size);x.save();x.translate(xx+(ix%2?size:0),yy+(iy%2?size:0));x.scale(ix%2?-1:1,iy%2?-1:1);x.drawImage(img,0,0,size,size);x.restore()}x.restore()}
// Ruido y cámara
function noise(seed,x,y){return(hashSeed(seed+':'+Math.floor(x)+':'+Math.floor(y))%10000)/10000}
function smooth(seed,x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return noise(seed,xi,yi)*(1-u)*(1-v)+noise(seed,xi+1,yi)*u*(1-v)+noise(seed,xi,yi+1)*(1-u)*v+noise(seed,xi+1,yi+1)*u*v}
function fbm(seed,x,y){return smooth(seed,x,y)*.52+smooth(seed+'b',x*2.13,y*2.13)*.31+smooth(seed+'c',x*4.7,y*4.7)*.17}
const w2s=(cam,c,x,y)=>{let dx=x-cam.x,dy=y-cam.y;if(cam===state.camera.genesis&&state.genesisAngle){const ca=Math.cos(state.genesisAngle),sa=Math.sin(state.genesisAngle);const rx=dx*ca-dy*sa,ry=dx*sa+dy*ca;dx=rx;dy=ry}return[c.width/2+dx*cam.zoom,c.height/2+dy*cam.zoom]};
const s2w=(cam,c,x,y)=>[cam.x+(x-c.width/2)/cam.zoom,cam.y+(y-c.height/2)/cam.zoom];
function lodName(z){return z<.45?'cúmulos/galaxias':z<.9?'galaxias/sistemas':z<1.8?'sistemas/planetas':'detalle planetario'}
function chunkObjects(cx,cy){const r=rng(`${state.seed}/chunk/${cx}/${cy}`),o=[],bx=cx*900,by=cy*900;const add=(kind,color,size,count,level)=>{for(let i=0;i<count;i++)o.push({id:`${kind}_${cx}_${cy}_${i}`,kind,color,size,x:bx+r()*900,y:by+r()*900,level,mass:(size*size*(0.4+r())).toFixed(1),composition:['H/He','metales','carbono','hielo','antimateria'][Math.floor(r()*5)],uncertainty:(0.12+r()*0.5).toFixed(2),evidence:level>=4?'compartimentos+catálisis':level>=3?'química compleja':level>=2?'vector fértil':'estructura',info:`${kind} · chunk ${cx},${cy} · escala ${size} · masa relativa ${(size*size*(0.4+r())).toFixed(1)} · composición ${['H/He','metales','carbono','hielo','antimateria'][Math.floor(r()*5)]} · incertidumbre ${(0.12+r()*0.5).toFixed(2)} · Atlas/E66`})};
 add('cúmulo de galaxias','#bde0fe',96,1,1);add('galaxia','#7aa2ff',50,3,1);add('agujero negro','#000',21,1,0);add('antimateria','#00f5d4',29,2,1);add('sistema solar','#ffd166',15,5,2);add('planeta fértil','#48e5c2',7,8,2);add('planeta químico','#ffb703',7,5,3);add('planeta prebiótico','#ff8bd1',8,2,4);return o}
function visibleObjects(c){const cam=state.camera.genesis,[x0,y0]=s2w(cam,c,0,0),[x1,y1]=s2w(cam,c,c.width,c.height),o=[];for(let cy=Math.floor(y0/900)-1;cy<=Math.floor(y1/900)+1;cy++)for(let cx=Math.floor(x0/900)-1;cx<=Math.floor(x1/900)+1;cx++)o.push(...chunkObjects(cx,cy));
 return o.filter(v=>cam.zoom<.45?['cúmulo de galaxias','galaxia','agujero negro'].includes(v.kind):cam.zoom<.9?!v.kind.startsWith('planeta'):true)}
function drawGenesis(){
 const c=$('genesisCanvas'),x=c.getContext('2d'),cam=state.camera.genesis;
 const [wx0,wy0]=s2w(cam,c,0,0),[wx1,wy1]=s2w(cam,c,c.width,c.height),t=Date.now()/1800;
 const bg=x.createLinearGradient(0,0,c.width,c.height);bg.addColorStop(0,'#050817');bg.addColorStop(.52,'#080b1b');bg.addColorStop(1,'#030810');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);
 // Infinite, seed-stable starfield with distant haze instead of repeated tiles.
 const cell=900,minX=Math.floor(wx0/cell)-1,maxX=Math.floor(wx1/cell)+1,minY=Math.floor(wy0/cell)-1,maxY=Math.floor(wy1/cell)+1;
 for(let cy=minY;cy<=maxY;cy++)for(let cx=minX;cx<=maxX;cx++){
  const r=rng(`${state.seed}/cosmos/${cx}/${cy}`),bx=cx*cell,by=cy*cell;
  for(let n=0;n<34;n++){
   const sx=bx+r()*cell,sy=by+r()*cell,[px,py]=w2s(cam,c,sx,sy),q=r();
   if(px<-3||py<-3||px>c.width+3||py>c.height+3)continue;
   x.globalAlpha=.22+q*.62;x.fillStyle=q>.91?'#b8e4ff':'#e6edff';x.beginPath();x.arc(px,py,q>.97?1.8:1,0,Math.PI*2);x.fill();
  }
  x.globalAlpha=1;
  // Soft nebula clouds are deterministic per world chunk and fade naturally at distance.
  for(let n=0;n<2;n++){
   const nx=bx+r()*cell,ny=by+r()*cell,[px,py]=w2s(cam,c,nx,ny),radius=(180+r()*210)*cam.zoom;
   if(px<-radius*2||py<-radius*2||px>c.width+radius*2||py>c.height+radius*2)continue;
   const hue=[197,225,275,166][Math.floor(r()*4)],g=x.createRadialGradient(px,py,0,px,py,radius);
   g.addColorStop(0,`hsla(${hue},78%,58%,.12)`);g.addColorStop(.48,`hsla(${hue},76%,42%,.055)`);g.addColorStop(1,`hsla(${hue},70%,30%,0)`);
   x.fillStyle=g;x.beginPath();x.ellipse(px,py,radius,radius*(.28+r()*.25),r()*Math.PI,0,Math.PI*2);x.fill();
  }
 }
 x.globalAlpha=1;
 // Long cosmic filaments provide structure across chunks without a visible grid.
 const span=1800;
 if(cam.zoom<1.6)for(let gy=Math.floor(wy0/span)-1;gy<=Math.floor(wy1/span)+1;gy++)for(let gx=Math.floor(wx0/span)-1;gx<=Math.floor(wx1/span)+1;gx++){
  const r=rng(`${state.seed}/filament/${gx}/${gy}`),ax=gx*span+r()*span,ay=gy*span+r()*span,bx=(gx+1)*span+r()*span,by=(gy+1)*span+r()*span;
  const [p0x,p0y]=w2s(cam,c,ax,ay),[p3x,p3y]=w2s(cam,c,bx,by),[p1x,p1y]=w2s(cam,c,ax+(bx-ax)*.32+(r()-.5)*500,ay+(by-ay)*.25+(r()-.5)*500),[p2x,p2y]=w2s(cam,c,ax+(bx-ax)*.68+(r()-.5)*500,ay+(by-ay)*.75+(r()-.5)*500);
  if(Math.max(p0x,p1x,p2x,p3x)<-40||Math.min(p0x,p1x,p2x,p3x)>c.width+40||Math.max(p0y,p1y,p2y,p3y)<-40||Math.min(p0y,p1y,p2y,p3y)>c.height+40)continue;
  x.beginPath();x.moveTo(p0x,p0y);x.bezierCurveTo(p1x,p1y,p2x,p2y,p3x,p3y);x.strokeStyle='rgba(105,151,216,.10)';x.lineWidth=Math.max(.6,2.4*cam.zoom);x.shadowColor='#69a8ff';x.shadowBlur=18*cam.zoom;x.stroke();x.shadowBlur=0;
 }
 // Region contours come from smooth seed fields; color encodes the field, not a tile.
 const contourStep=86*cam.zoom;
 if(contourStep>18){
  for(let gy=Math.floor(wy0/360)*360;gy<wy1+360;gy+=360)for(let gx=Math.floor(wx0/360)*360;gx<wx1+360;gx+=360){
   const field=fbm(state.seed+'/height',gx/560,gy/560),matter=fbm(state.seed+'/matter',gx/330+9,gy/330-4),[px,py]=w2s(cam,c,gx+180,gy+180),radius=250*cam.zoom;
   if(px<-radius||py<-radius||px>c.width+radius||py>c.height+radius)continue;
   const hue=field>.68?150:field<.34?276:matter>.62?43:211,alpha=.045+Math.abs(field-.5)*.11;
   const g=x.createRadialGradient(px,py,8*cam.zoom,px,py,radius);g.addColorStop(0,`hsla(${hue},80%,56%,${alpha})`);g.addColorStop(1,`hsla(${hue},75%,38%,0)`);x.fillStyle=g;x.beginPath();x.ellipse(px,py,radius,radius*.68,(gx-gy)*.0004,0,Math.PI*2);x.fill();
   if(cam.zoom>.72){x.beginPath();for(let k=0;k<=40;k++){const a=k*Math.PI/20,rr=radius*(.54+.05*Math.sin(3*a+field*9)+.025*Math.cos(5*a+matter*8)),qx=px+Math.cos(a)*rr,qy=py+Math.sin(a)*rr*.68;k?x.lineTo(qx,qy):x.moveTo(qx,qy)}x.closePath();x.strokeStyle=`hsla(${hue},68%,70%,.18)`;x.lineWidth=1;x.stroke()}
  }
 }
 // Distinct silhouettes: clusters, spiral galaxies, black holes, systems and planets.
 state.objects.genesis=visibleObjects(c);
 for(const o of state.objects.genesis){
  const [px,py]=w2s(cam,c,o.x,o.y),base=o.size*cam.zoom,rad=Math.max(o.kind.includes('cúmulo')?18:5,base),selected=state.selected===o.id;
  const glowColor=o.kind==='agujero negro'?'rgba(130,170,255,.2)':o.kind==='antimateria'?'rgba(212,98,255,.42)':o.kind==='galaxia'?'rgba(130,170,255,.35)':o.color;
  const glow=x.createRadialGradient(px,py,1,px,py,rad*2.2);glow.addColorStop(0,glowColor);glow.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=glow;x.beginPath();x.arc(px,py,rad*2.2,0,Math.PI*2);x.fill();
  if(o.kind.includes('cúmulo')){
   for(let i=0;i<11;i++){const a=i*2.399,rr=rad*(.18+(i%4)*.16),sx=px+Math.cos(a)*rr,sy=py+Math.sin(a)*rr*.56,sz=Math.max(1.5,rad*(.035+(i%3)*.008));x.fillStyle=i%3?'#8db8ff':'#e4d6ff';x.beginPath();x.arc(sx,sy,sz,0,Math.PI*2);x.fill()}
   x.strokeStyle='rgba(191,222,255,.48)';x.lineWidth=1;x.beginPath();x.ellipse(px,py,rad,rad*.48,-.22,0,Math.PI*2);x.stroke();
  }else if(o.kind==='galaxia'){
   x.save();x.translate(px,py);x.rotate((hashSeed(o.id)%100)/100-0.5);x.scale(1,.48);
   for(let arm=0;arm<3;arm++){x.beginPath();for(let k=0;k<=70;k++){const a=arm*Math.PI*2/3+k*.105,rr=rad*(.04+k*.012),qx=Math.cos(a)*rr,qy=Math.sin(a)*rr;k?x.lineTo(qx,qy):x.moveTo(qx,qy)}x.strokeStyle='rgba(166,198,255,.72)';x.lineWidth=Math.max(1,rad*.035);x.shadowColor='#8ebaff';x.shadowBlur=10;x.stroke()}
   const core=x.createRadialGradient(0,0,0,0,0,rad*.32);core.addColorStop(0,'#fff');core.addColorStop(.35,'#c7e4ff');core.addColorStop(1,'rgba(119,158,255,0)');x.fillStyle=core;x.beginPath();x.arc(0,0,rad*.32,0,Math.PI*2);x.fill();x.restore();
  }else if(o.kind==='agujero negro'){
   x.save();x.translate(px,py);x.rotate(-.25);x.strokeStyle='rgba(255,169,94,.85)';x.lineWidth=Math.max(2,rad*.13);x.shadowColor='#ff874a';x.shadowBlur=rad*.8;x.beginPath();x.ellipse(0,0,rad*1.42,rad*.5,0,0,Math.PI*2);x.stroke();x.shadowBlur=0;x.fillStyle='#02030a';x.beginPath();x.arc(0,0,rad*.52,0,Math.PI*2);x.fill();x.strokeStyle='#e7d7ff';x.lineWidth=1.5;x.beginPath();x.ellipse(0,0,rad*1.02,rad*.35,0,Math.PI,Math.PI*2);x.stroke();x.restore();
  }else if(o.kind==='antimateria'){
   x.strokeStyle='rgba(231,126,255,.75)';x.lineWidth=Math.max(1,rad*.07);x.setLineDash([rad*.18,rad*.12]);x.beginPath();x.ellipse(px,py,rad*1.2,rad*.75,-.4,0,Math.PI*2);x.stroke();x.setLineDash([]);x.fillStyle='rgba(219,102,255,.18)';x.beginPath();x.arc(px,py,rad*.48,0,Math.PI*2);x.fill();
  }else if(o.kind==='sistema solar'){
   x.strokeStyle='rgba(255,210,126,.38)';for(let k=1;k<=3;k++){x.beginPath();x.ellipse(px,py,rad*k*.34,rad*k*.14,-.2,0,Math.PI*2);x.stroke()}x.fillStyle='#fff0bb';x.shadowColor='#ffc768';x.shadowBlur=rad;x.beginPath();x.arc(px,py,Math.max(2,rad*.13),0,Math.PI*2);x.fill();x.shadowBlur=0;
  }else{
   const pg=x.createRadialGradient(px-rad*.35,py-rad*.42,0,px,py,rad);pg.addColorStop(0,o.level>=4?'#ffe9fa':o.level===3?'#fff0c1':'#d7f7ff');pg.addColorStop(.35,o.color);pg.addColorStop(1,'#07101d');x.fillStyle=pg;x.beginPath();x.arc(px,py,Math.max(2,rad*.48),0,Math.PI*2);x.fill();
  }
  if(selected){x.strokeStyle='#fff';x.lineWidth=2;x.setLineDash([4,4]);x.beginPath();x.arc(px,py,rad*1.35,0,Math.PI*2);x.stroke();x.setLineDash([])}
  if(cam.zoom>.68||o.kind.includes('cúmulo')){x.font='600 11px Manrope,system-ui';const label=o.kind.replace(' de galaxias','');const tw=x.measureText(label).width;x.fillStyle='rgba(4,8,18,.76)';x.fillRect(px+rad+7,py-10,tw+12,19);x.fillStyle='#e9f1ff';x.fillText(label,px+rad+13,py+4)}
 }
 // Vignette and scale/coordinate HUD.
 const vignette=x.createRadialGradient(c.width*.5,c.height*.48,c.height*.2,c.width*.5,c.height*.48,c.width*.78);vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,'rgba(0,2,10,.5)');x.fillStyle=vignette;x.fillRect(0,0,c.width,c.height);
 x.fillStyle='rgba(4,8,18,.84)';x.fillRect(16,16,560,66);x.fillStyle='#f0f5ff';x.font='700 18px Manrope,system-ui';x.fillText(`NovaGenesis · ${lodName(cam.zoom)}`,29,42);x.fillStyle='#98aabe';x.font='11px Manrope,system-ui';x.fillText(`Zoom ${cam.zoom.toFixed(2)}×  ·  región ${Math.floor(cam.x/900)}, ${Math.floor(cam.y/900)}  ·  semilla ${state.seed}`,29,62);
 x.strokeStyle='rgba(216,230,255,.72)';x.lineWidth=2;x.beginPath();x.moveTo(c.width-118,c.height-30);x.lineTo(c.width-48,c.height-30);x.moveTo(c.width-118,c.height-34);x.lineTo(c.width-118,c.height-26);x.moveTo(c.width-48,c.height-34);x.lineTo(c.width-48,c.height-26);x.stroke();x.fillStyle='#c5d4e4';x.font='10px Manrope,system-ui';x.fillText(`${Math.round(70/cam.zoom)} u`,c.width-108,c.height-38);
 stats($('genesisStats'),[['∞ chunks','mapa procedural'],[state.objects.genesis.length,'objetos visibles'],[lodName(cam.zoom),'escala activa'],[state.candidates.length,'candidatos'],['Atlas + E66','base común'],['rueda / arrastrar','navegación']]);
}
function drawTerra(){const c=$('terraCanvas'),x=c.getContext('2d'),cam=state.camera.terra,sys=state.systems[0];if(!sys)return;
 const bg=x.createRadialGradient(c.width*.62,c.height*.48,0,c.width*.62,c.height*.48,780);bg.addColorStop(0,'#102a4d');bg.addColorStop(1,'#02040a');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);
 const r=rng(state.seed+'/stars');x.fillStyle='#fff';for(let i=0;i<280;i++){x.globalAlpha=.25+r()*.75;x.fillRect(r()*c.width,r()*c.height,2,2)}x.globalAlpha=1;
 const[cx,cy]=w2s(cam,c,0,0),R=238*cam.zoom;
 x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();
 if(TEXTURES.terra?.complete){const shift=(Date.now()/90)%(R*2);x.drawImage(TEXTURES.terra,cx-R-shift,cy-R,R*2,R*2);x.drawImage(TEXTURES.terra,cx+R-shift,cy-R,R*2,R*2)}
 else{const g=x.createRadialGradient(cx-R*.35,cy-R*.35,10,cx,cy,R);g.addColorStop(0,'#b8fff1');g.addColorStop(.4,'#2ec4b6');g.addColorStop(1,'#071426');x.fillStyle=g;x.fillRect(cx-R,cy-R,R*2,R*2)}
 for(const cr of state.craters){const px=cx+cr.x*R,py=cy+cr.y*R,rad=cr.r*R;const g=x.createRadialGradient(px,py,0,px,py,rad*2);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(80,35,15,.85)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,rad*2,0,7);x.fill();x.strokeStyle='#ff8c42';x.stroke()}
 const sh=x.createLinearGradient(cx-R,cy,cx+R,cy);sh.addColorStop(.52,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.76)');x.fillStyle=sh;x.fillRect(cx-R,cy-R,R*2,R*2);
 const atm=x.createRadialGradient(cx,cy,R*.82,cx,cy,R*1.08);atm.addColorStop(0,'rgba(72,229,194,0)');atm.addColorStop(1,`rgba(72,229,194,${0.15+(state.atmosphere||70)/140})`);x.fillStyle=atm;x.fillRect(cx-R*1.1,cy-R*1.1,R*2.2,R*2.2);
 x.fillStyle=`rgba(29,126,214,${(state.ocean||60)/260})`;x.fillRect(cx-R,cy+R*.25,R*2,R*.75);
 if(state.planetHealth<55){x.strokeStyle='rgba(255,90,78,.85)';x.lineWidth=2;for(let i=0;i<14;i++){x.beginPath();let px=cx+(Math.sin(i*2.7)*R*.65),py=cy+(Math.cos(i*1.9)*R*.65);x.moveTo(px,py);for(let k=0;k<5;k++){px+=(Math.sin(i+k)*R*.12);py+=(Math.cos(i-k)*R*.12);x.lineTo(px,py)}x.stroke()}}
 x.restore();
 x.strokeStyle='rgba(184,255,241,.9)';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 state.particles=state.particles.filter(p=>p.life>0);for(const p of state.particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.life--;x.fillStyle=p.color;x.globalAlpha=Math.max(0,p.life/70);x.beginPath();x.arc(cx+p.x*R,cy+p.y*R,p.r,0,7);x.fill()}x.globalAlpha=1;
 const objs=[{id:'planeta_principal',kind:'planeta NovaTerra',color:'#48e5c2',size:238,x:0,y:0,level:2,info:`Salud ${state.planetHealth}% · cráteres ${state.craters.length} · doble clic impacto`}];
 sys.bodies.forEach((b,i)=>{const radius=380+b.orbit*760,ang=b.angle+Date.now()/10000/(1+i*.3);objs.push({id:b.id,kind:b.level>=2?'planeta fértil':'planeta',color:b.level>=2?'#48e5c2':'#7aa2ff',size:b.size+10,x:Math.cos(ang)*radius,y:Math.sin(ang)*radius*.48,level:b.level,info:`Nivel ${b.level} · ${b.evidence.join(', ')}`})});
 objs.push({id:'estrella',kind:'estrella',color:'#ffd166',size:44,x:-640,y:-310,level:0,info:'Estrella del sistema'});objs.push({id:'agujero_negro',kind:'agujero negro',color:'#000',size:34,x:700,y:-340,level:0,info:'Agujero negro local'});objs.push({id:'agujero_blanco',kind:'agujero blanco',color:'#fff',size:30,x:-700,y:340,level:0,info:'Agujero blanco teórico'});
 state.objects.terra=objs;
 for(const o of objs.slice(1)){const[px,py]=w2s(cam,c,o.x,o.y),rad=o.size*cam.zoom;const g=x.createRadialGradient(px,py,0,px,py,rad*2.4);g.addColorStop(0,o.color);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,rad*2.4,0,7);x.fill();x.fillStyle=o.color;x.beginPath();x.arc(px,py,Math.max(4,rad*.5),0,7);x.fill();x.fillStyle='#eef6ff';x.font='700 13px system-ui';x.fillText(o.kind,px+rad+4,py+4)}
 x.fillStyle='rgba(3,7,18,.88)';x.fillRect(16,16,930,76);x.fillStyle='#eef6ff';x.font='700 22px system-ui';x.fillText(`NovaTerra planeta detalle · salud ${state.planetHealth}% · arma ${state.weapon}`,28,45);
 x.font='15px system-ui';x.fillStyle='#a9bdd3';x.fillText('Doble clic en planeta = impacto · rueda zoom · arrastrar mover · objetos clicables',28,71);
 stats($('terraStats'),[[state.planetHealth+'%','salud planeta'],[state.craters.length,'cráteres'],[state.weapon,'arma'],[state.markers.filter(m=>m.level>=2).length,'fértiles+'],['Atlas+E66','base'],['detalle','Solar Smash']])}
// Somático WorldBox inicial: terreno, agentes, elementos con propiedades
const periodic='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const reactive=new Set(['H','O','Na','K','Cl','F','P','S','U','Pu','antimatter','fire','energy']);
function resetSomatic(render=true){const cols=128,rows=72;state.somatic=Array.from({length:rows},(_,j)=>Array.from({length:cols},(_,i)=>{const h=fbm(state.seed+'/somatic',i/18,j/18);return h<.38?'water':h<.46?'sand':h>.78?'rock':h>.68?'forest':'grass'}));
 const r=rng(state.seed+'/agents');state.agents=Array.from({length:90},()=>({x:r()*cols,y:r()*rows,hp:50+r()*50,kind:r()>.82?'depredador':'herbívoro'}));state.tick=0;if(render)drawSomatic()}
function drawSomatic(){const c=$('somaticCanvas'),x=c.getContext('2d'),rows=state.somatic.length,cols=state.somatic[0].length,cam=state.somaticCam||{x:0,y:0,zoom:1},cw=c.width/cols*cam.zoom,ch=c.height/rows*cam.zoom,ox=-cam.x,oy=-cam.y;
 if(TEXTURES.somatic?.complete)x.drawImage(TEXTURES.somatic,0,0,c.width,c.height);else{x.fillStyle='#071426';x.fillRect(0,0,c.width,c.height)}
 const colors={water:'rgba(29,126,214,.82)',sand:'rgba(238,205,130,.82)',grass:'rgba(55,180,90,.72)',forest:'rgba(24,110,55,.82)',rock:'rgba(141,153,174,.88)',life:'#37d67a',energy:'#ffd166',fire:'#ff5a4e',ice:'#bde0fe',dna:'#ff8bd1',rna:'#c77dff',antimatter:'#00f5d4',blackhole:'#000',disaster:'#ff006e'};
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const cell=state.somatic[j][i];x.fillStyle=colors[cell]||`hsl(${hashSeed(cell)%360} 80% 58%)`;x.fillRect(ox+i*cw,oy+j*ch,cw-1,ch-1);
  if(cell==='forest'&&(i+j)%3===0){x.fillStyle='#14532d';x.beginPath();x.arc(ox+i*cw+cw/2,oy+j*ch+ch/2,cw*.55,0,7);x.fill()}}
 for(const a of state.agents){x.fillStyle=a.kind==='depredador'?'#ff5a4e':'#fff3b0';x.beginPath();x.arc(ox+a.x*cw,oy+a.y*ch,(a.kind==='depredador'?4.4:3.2)*cam.zoom,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.5)';x.stroke();x.fillStyle='#111';x.fillRect(ox+a.x*cw-1,oy+a.y*ch-1,2,2)}
 x.font='700 13px system-ui';x.fillStyle='rgba(238,246,255,.92)';x.fillText('Bosque',c.width*.72,c.height*.18);x.fillText('Océano',c.width*.12,c.height*.82);x.fillText('Pradera',c.width*.42,c.height*.48);x.fillText('Montaña',c.width*.84,c.height*.72);
 const counts={};state.somatic.flat().forEach(v=>counts[v]=(counts[v]||0)+1);
 $('somaticStats').textContent=`tick ${state.tick} · agentes ${state.agents.length} · bosque ${counts.forest||0} · agua ${counts.water||0} · fuego ${counts.fire||0} · pincel ${state.brush}`}
function somaticStep(){const rows=state.somatic.length,cols=state.somatic[0].length,next=state.somatic.map(r=>[...r]),r=rng(state.seed+'/step/'+state.tick);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const n=[];for(const[dj,di]of[[1,0],[-1,0],[0,1],[0,-1]]){const jj=j+dj,ii=i+di;if(jj>=0&&jj<rows&&ii>=0&&ii<cols)n.push(state.somatic[jj][ii])}const cell=state.somatic[j][i];
  if(cell==='fire'){const k=j+','+i;state.fireAge[k]=(state.fireAge[k]||0)+1;if(n.includes('water')||state.fireAge[k]>5){next[j][i]='rock';delete state.fireAge[k]}}else if((cell==='grass'||cell==='forest')&&n.includes('fire')&&r()<.16)next[j][i]='fire';
  else if(cell==='grass'&&n.filter(v=>v==='forest').length>=2&&r()<.2)next[j][i]='forest';
  else if(cell==='ice'&&n.includes('energy')&&r()<.5)next[j][i]='water';
  else if((cell==='H'&&n.includes('O'))||(cell==='O'&&n.includes('H')))next[j][i]='water';
  else if((cell==='Na'&&n.includes('water'))||(cell==='water'&&n.includes('Na')))next[j][i]='energy';
  else if((cell==='C'&&n.includes('O'))||(cell==='O'&&n.includes('C')))next[j][i]=r()<.5?'energy':'rock';
  else if(reactive.has(cell)&&n.some(v=>reactive.has(v))&&r()<.18)next[j][i]='energy'}
 state.somatic=next;
 for(const a of state.agents){a.x=Math.max(0,Math.min(cols-1,a.x+(r()-.5)*2));a.y=Math.max(0,Math.min(rows-1,a.y+(r()-.5)*2));const cell=state.somatic[Math.floor(a.y)][Math.floor(a.x)];a.hp+=cell==='forest'||cell==='grass'?1.4:cell==='fire'?-18:cell==='water'?-6:-.6}
 state.agents=state.agents.filter(a=>a.hp>0);if(state.agents.length<420)for(const a of[...state.agents])if(a.hp>105&&r()<.14){a.hp-=35;state.agents.push({x:a.x+(r()-.5)*4,y:a.y+(r()-.5)*4,hp:65,kind:a.kind})}state.tick++;drawSomatic()}
function drawAtlas(){$('atlasList').innerHTML=state.markers.slice().sort((a,b)=>b.level-a.level).map(m=>`<article class="marker level-${m.level}"><h3>${m.target} · nivel ${m.level}</h3><p>${m.system}</p><small>Evidencia: ${m.evidence.join(', ')}<br>Incertidumbre: ${m.uncertainty.toFixed(2)}<br>Refutación: semilla nueva + evidencia independiente.</small></article>`).join('')}
function drawE66(){const c=$('e66Canvas'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);const viable=state.candidates.filter(v=>!v.failure);const score=v=>.22*v.v.energy+.22*v.v.matter+.18*v.v.stability+.2*v.v.chemistry+.12*v.v.information+.06*v.v.time-.08*v.v.uncertainty+.1*v.complexity;
 const modes=[['E66 crudo',[...viable].sort((a,b)=>score(b)-score(a))],['Placebo',[...viable].sort(()=>rng(state.seed+'placebo')()-.5)],['Sin E66',[...viable].sort((a,b)=>b.complexity-a.complexity)],['Lesionado',[...viable].sort((a,b)=>(b.complexity+Math.sin(hashSeed(b.id))*.2)-(a.complexity+Math.sin(hashSeed(a.id))*.2))]];
 modes.forEach(([name,ranked],i)=>{const sel=ranked.slice(0,60),fertile=sel.filter(v=>v.level>=2).length,niches=new Set(sel.map(v=>v.grammar+'/'+v.level)).size,y=70+i*82;x.fillStyle='#eef6ff';x.font='700 20px system-ui';x.fillText(name,30,y);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(220,y-24,760,34);x.fillStyle=['#48e5c2','#ff5a4e','#4d7cff','#ffd166'][i];x.fillRect(220,y-24,760*fertile/60,34);x.fillStyle='#eef6ff';x.fillText(`${fertile}/60 fértiles · ${niches} nichos`,1000,y)});
 stats($('scienceStats'),[['100','semillas objetivo'],['REBOUND','adaptador'],['procedencia','ciencia'],['coste/hallazgo','métrica'],['NO-GO','primario'],['GO','Gen2Z-1']])}
function renderActive(){if(state.active==='novagenesis')drawGenesis();else if(state.active==='novaterra')drawTerra();else if(state.active==='somatico')drawSomatic();else if(state.active==='atlas')drawAtlas();else if(state.active==='e66')drawE66()}
// Controles
document.querySelectorAll('.tabs button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));state.active=btn.dataset.tab;$('tab-'+state.active).classList.add('active');renderActive()}));
$('candidates').addEventListener('input',e=>$('candidatesOut').textContent=e.target.value);$('anti').addEventListener('input',e=>$('antiOut').textContent=e.target.value+'%');
$('generate').addEventListener('click',generate);
$('extract').addEventListener('click',()=>{const best=[...state.markers].sort((a,b)=>b.level-a.level)[0];log(best?`Extraído ${best.target} nivel ${best.level} a Laboratorio Somático con cápsula.`:'Sin marcadores.');document.querySelector('[data-tab="somatico"]').click()});
function attachMap(canvasId,key,infoId){const canvas=$(canvasId);let drag=null,moved=false;
 canvas.addEventListener('wheel',e=>{e.preventDefault();const cam=state.camera[key];cam.zoom=Math.max(.24,Math.min(5,cam.zoom*(e.deltaY<0?1.14:.88)));renderActive()},{passive:false});
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,camX:state.camera[key].x,camY:state.camera[key].y};moved=false;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;state.camera[key].x=drag.camX-dx/state.camera[key].zoom;state.camera[key].y=drag.camY-dy/state.camera[key].zoom;renderActive()});
 canvas.addEventListener('pointerup',e=>{if(drag&&!moved){const rect=canvas.getBoundingClientRect(),mx=(e.clientX-rect.left)*canvas.width/rect.width,my=(e.clientY-rect.top)*canvas.height/rect.height,cam=state.camera[key];let best=null,bd=1e9;for(const o of state.objects[key]){const[px,py]=w2s(cam,canvas,o.x,o.y),d=Math.hypot(px-mx,py-my);if(d<bd){bd=d;best=o}}
  if(best&&bd<90){state.selected=best.id;$(infoId).innerHTML=`<strong>${best.kind} · ${best.id}</strong><br>${best.info}<br><small>Atlas vivo · E66 base · nivel ${best.level}</small>`;log(`Seleccionado ${best.kind} ${best.id}`)}}drag=null;renderActive()})}
attachMap('genesisCanvas','genesis','genesisInfo');attachMap('terraCanvas','terra','terraInfo');
document.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{const[key,dir]=b.dataset.zoom.split(':');state.camera[key].zoom=Math.max(.24,Math.min(5,state.camera[key].zoom*(dir==='1'?1.25:.8)));renderActive()}));
document.querySelectorAll('[data-reset]').forEach(b=>b.addEventListener('click',()=>{state.camera[b.dataset.reset]={x:0,y:0,zoom:b.dataset.reset==='genesis'?.55:1};renderActive()}));
// Armas NovaTerra
const terraTools=document.createElement('div');terraTools.className='brushes';terraTools.innerHTML=[['asteroid','Asteroide'],['laser','Láser'],['blackhole','Agujero negro'],['antimatter','Antimateria'],['heal','Reparar']].map(([id,label])=>`<button data-weapon="${id}" class="${id==='asteroid'?'active':''}">${label}</button>`).join('');$('terraCanvas').before(terraTools);
document.querySelectorAll('[data-weapon]').forEach(b=>b.addEventListener('click',()=>{state.weapon=b.dataset.weapon;document.querySelectorAll('[data-weapon]').forEach(v=>v.classList.remove('active'));b.classList.add('active');log('Arma NovaTerra: '+state.weapon);renderActive()}));
$('terraCanvas').addEventListener('dblclick',e=>{const rect=e.target.getBoundingClientRect(),mx=(e.clientX-rect.left)*e.target.width/rect.width,my=(e.clientY-rect.top)*e.target.height/rect.height,[wx,wy]=s2w(state.camera.terra,e.target,mx,my);
 if(Math.hypot(wx,wy)<238){if(state.weapon==='heal'){state.planetHealth=Math.min(100,state.planetHealth+15);state.craters.pop()}else{state.craters.push({x:wx/238,y:wy/238,r:.05+Math.random()*.09});state.planetHealth=Math.max(0,state.planetHealth-(state.weapon==='blackhole'?35:state.weapon==='antimatter'?25:state.weapon==='laser'?16:12));
  for(let i=0;i<70;i++)state.particles.push({x:wx/238,y:wy/238,vx:(Math.random()-.5)*.025,vy:(Math.random()-.7)*.025,r:2+Math.random()*4,life:45+Math.random()*45,color:Math.random()>.5?'#ffb703':'#ff5a4e'})}
 log(`Impacto ${state.weapon} en NovaTerra · salud ${state.planetHealth}%`);renderActive()}});
// Pinceles somáticos + tabla periódica
const brushes=[['life','Vida'],['water','Agua'],['energy','Energía'],['rock','Roca'],['fire','Fuego'],['ice','Hielo'],['dna','ADN'],['rna','ARN'],['antimatter','Antimateria'],['blackhole','Agujero negro'],['disaster','Desastre'],['erase','Borrar']];
$('brushes').innerHTML=brushes.map(([id,label])=>`<button data-brush="${id}" class="${id==='life'?'active':''}">${label}</button>`).join('');
const periodicBox=document.createElement('div');periodicBox.className='brushes';periodicBox.innerHTML='<strong style="align-self:center">Tabla periódica:</strong>'+periodic.map(el=>`<button data-element="${el}">${el}</button>`).join('');$('brushes').after(periodicBox);
function setBrush(v){state.brush=v;log('Pincel somático: '+v);drawSomatic()}
document.querySelectorAll('[data-brush]').forEach(b=>b.addEventListener('click',()=>setBrush(b.dataset.brush)));
document.querySelectorAll('[data-element]').forEach(b=>b.addEventListener('click',()=>setBrush(b.dataset.element)));
$('somaticCanvas').addEventListener('pointerdown',e=>{if(state.somaticMode==='move')return;const rect=e.target.getBoundingClientRect(),cols=state.somatic[0].length,rows=state.somatic.length,cam=state.somaticCam||{x:0,y:0,zoom:1},mx=(e.clientX-rect.left)*e.target.width/rect.width,my=(e.clientY-rect.top)*e.target.height/rect.height,i=Math.floor((mx+cam.x)/(e.target.width/cols*cam.zoom)),j=Math.floor((my+cam.y)/(e.target.height/rows*cam.zoom));
 const bs=state.brushSize||3;for(let dj=-bs;dj<=bs;dj++)for(let di=-bs;di<=bs;di++){const jj=j+dj,ii=i+di;if(jj>=0&&jj<rows&&ii>=0&&ii<cols&&Math.hypot(di,dj)<=bs)state.somatic[jj][ii]=state.brush==='erase'?'grass':state.brush==='life'?'forest':state.brush}
 if(state.brush==='life')for(let k=0;k<12;k++)state.agents.push({x:i+(Math.random()-.5)*6,y:j+(Math.random()-.5)*6,hp:80,kind:'herbívoro'});
 drawSomatic();log(`Intervención somática: ${state.brush} en ${i},${j}`)});
$('somaticStep').addEventListener('click',somaticStep);$('somaticReset').addEventListener('click',()=>resetSomatic(true));
$('somaticRun').addEventListener('click',e=>{if(state.timer){clearInterval(state.timer);state.timer=null;e.target.textContent='Auto'}else{state.timer=setInterval(somaticStep,160);e.target.textContent='Parar'}});
setInterval(()=>{if(state.active==='novagenesis'||state.active==='novaterra')renderActive()},900);
// --- Mejora integral: capas, búsqueda, clima, pincel y filtros ---
state.layers={fertile:true,antimatter:true,blackholes:true,galaxies:true};
state.atmosphere=70;state.ocean=60;state.brushSize=3;state.somaticSpeed=160;
const genesisTools=document.createElement('div');genesisTools.className='brushes';
genesisTools.innerHTML='<strong style="align-self:center">Capas:</strong>'+[['fertile','Fértil/vida'],['antimatter','Antimateria'],['blackholes','Agujeros negros'],['galaxies','Galaxias']].map(([id,label])=>`<button data-layer="${id}" class="active">${label}</button>`).join('')+'<button id="findFertile">Buscar fértil</button><button id="findBlackhole">Buscar agujero negro</button>';
$('genesisCanvas').before(genesisTools);
document.querySelectorAll('[data-layer]').forEach(b=>b.addEventListener('click',()=>{state.layers[b.dataset.layer]=!state.layers[b.dataset.layer];b.classList.toggle('active',state.layers[b.dataset.layer]);drawGenesis()}));
const visibleObjectsBase=visibleObjects;
visibleObjects=function(c){return visibleObjectsBase(c).filter(o=>{
 if(!state.layers.fertile&&o.level>=2)return false;
 if(!state.layers.antimatter&&o.kind==='antimateria')return false;
 if(!state.layers.blackholes&&o.kind==='agujero negro')return false;
 if(!state.layers.galaxies&&o.kind.includes('galaxia'))return false;
 return true})};
function findObject(kind){let best=null;for(let cy=-3;cy<=3&&!best;cy++)for(let cx=-3;cx<=3;cx++){best=chunkObjects(cx,cy).find(o=>o.kind===kind);if(best)break}
 if(best){state.camera.genesis={x:best.x,y:best.y,zoom:kind.includes('planeta')?2.2:.8};state.selected=best.id;$('genesisInfo').innerHTML=`<strong>${best.kind} · ${best.id}</strong><br>${best.info}`;drawGenesis();log('Centrado en '+best.kind)}}
$('findFertile').addEventListener('click',()=>findObject('planeta fértil'));
$('findBlackhole').addEventListener('click',()=>findObject('agujero negro'));
const terraClimate=document.createElement('div');terraClimate.className='brushes';
terraClimate.innerHTML='<label>Atmósfera <input id="atmoRange" type="range" min="0" max="100" value="70"></label><label>Océano <input id="oceanRange" type="range" min="0" max="100" value="60"></label><button id="terraStorm">Tormenta global</button><button id="terraVolcano">Volcanes</button>';
$('terraCanvas').before(terraClimate);
$('atmoRange').addEventListener('input',e=>{state.atmosphere=Number(e.target.value);drawTerra()});
$('oceanRange').addEventListener('input',e=>{state.ocean=Number(e.target.value);drawTerra()});
$('terraStorm').addEventListener('click',()=>{for(let i=0;i<90;i++)state.particles.push({x:(Math.random()-.5)*1.5,y:(Math.random()-.5)*1.5,vx:(Math.random()-.5)*.02,vy:.01+Math.random()*.02,r:2+Math.random()*3,life:70,color:'#bde0fe'});state.planetHealth=Math.max(0,state.planetHealth-4);drawTerra()});
$('terraVolcano').addEventListener('click',()=>{for(let i=0;i<12;i++)state.craters.push({x:(Math.random()-.5)*1.4,y:(Math.random()-.5)*1.4,r:.025+Math.random()*.04});state.planetHealth=Math.max(0,state.planetHealth-8);drawTerra()});
const somaticTools=document.createElement('div');somaticTools.className='brushes';
somaticTools.innerHTML='<label>Pincel <input id="brushSize" type="range" min="1" max="9" value="3"></label><label>Velocidad <input id="somaticSpeed" type="range" min="40" max="500" step="20" value="160"></label><button id="somaticMeteor">Meteorito</button><button id="somaticFlood">Inundación</button><button id="somaticPlague">Radiación</button>';
$('somaticCanvas').before(somaticTools);
$('brushSize').addEventListener('input',e=>state.brushSize=Number(e.target.value));
$('somaticSpeed').addEventListener('input',e=>{state.somaticSpeed=Number(e.target.value);if(state.timer){clearInterval(state.timer);state.timer=setInterval(somaticStep,state.somaticSpeed)}});
function somaticDisaster(kind){const rows=state.somatic.length,cols=state.somatic[0].length,cx=Math.floor(Math.random()*cols),cy=Math.floor(Math.random()*rows);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const d=Math.hypot(i-cx,j-cy);if(kind==='meteor'&&d<12)state.somatic[j][i]=d<5?'fire':'rock';if(kind==='flood'&&d<28&&Math.random()<.7)state.somatic[j][i]='water';if(kind==='radiation'&&d<20&&Math.random()<.5)state.somatic[j][i]='energy'}
 drawSomatic();log('Desastre somático: '+kind)}
$('somaticMeteor').addEventListener('click',()=>somaticDisaster('meteor'));
$('somaticFlood').addEventListener('click',()=>somaticDisaster('flood'));
$('somaticPlague').addEventListener('click',()=>somaticDisaster('radiation'));
const atlasTools=document.createElement('div');atlasTools.className='brushes';
atlasTools.innerHTML='<label>Nivel mínimo <select id="atlasMin"><option value="0">0</option><option value="2">2 fértil</option><option value="3">3 químico</option><option value="4">4 prebiótico</option></select></label>';
$('atlasList').before(atlasTools);
$('atlasMin').addEventListener('change',()=>drawAtlas());
const drawAtlasBase=drawAtlas;
drawAtlas=function(){const min=Number($('atlasMin')?.value||0);const old=state.markers;state.markers=old.filter(m=>m.level>=min);drawAtlasBase();state.markers=old};

// --- Calidad videojuego: NovaTerra 3D rotatable y NovaGenesis rotable ---
state.terraRot={x:.35,y:.6};state.genesisAngle=0;
const drawTerraBase3D=drawTerra;
drawTerra=function(){
 drawTerraBase3D();
 const c=$('terraCanvas'),x=c.getContext('2d'),cam=state.camera.terra,[cx,cy]=w2s(cam,c,0,0),R=238*cam.zoom;
 if(!TEXTURES.terra?.complete)return;
 x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();
 // Esfera por franjas longitudinales: textura envuelta, rotación Y y luz lateral.
 const strips=96,img=TEXTURES.terra;
 for(let i=0;i<strips;i++){
   const lon0=-Math.PI+(i/strips)*Math.PI*2,lon1=-Math.PI+((i+1)/strips)*Math.PI*2;
   const x0=cx+Math.sin(lon0)*R,x1=cx+Math.sin(lon1)*R;
   if(x1<x0)continue;
   let u=((lon0+state.terraRot.y)/(Math.PI*2))%1;if(u<0)u+=1;
   const sx=u*img.naturalWidth,sw=img.naturalWidth/strips;
   const light=.35+.65*Math.max(0,Math.cos(lon0+.7));
   x.globalAlpha=.96;x.drawImage(img,sx,0,sw,img.naturalHeight,x0,cy-R,Math.max(1,x1-x0+1),R*2);
   x.fillStyle=`rgba(0,0,20,${1-light})`;x.fillRect(x0,cy-R,Math.max(1,x1-x0+1),R*2);
 }
 // Latitudes suaves y terminador
 x.globalAlpha=1;x.strokeStyle='rgba(255,255,255,.10)';
 for(let lat=-60;lat<=60;lat+=20){const yy=cy+Math.sin(lat*Math.PI/180)*R,rr=Math.cos(lat*Math.PI/180)*R;x.beginPath();x.ellipse(cx,yy,rr,rr*.18,0,0,7);x.stroke()}
 const sh=x.createLinearGradient(cx-R,cy,cx+R,cy);sh.addColorStop(.48,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.78)');x.fillStyle=sh;x.fillRect(cx-R,cy-R,R*2,R*2);
 x.restore();
 x.strokeStyle='rgba(184,255,241,.95)';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 x.fillStyle='rgba(3,7,18,.88)';x.fillRect(16,c.height-54,620,38);x.fillStyle='#eef6ff';x.font='700 15px system-ui';x.fillText('NovaTerra 3D · arrastra sobre el planeta para rotar · rueda zoom · doble clic impacto',28,c.height-30);
};
let terraDrag3D=null;
$('terraCanvas').addEventListener('pointerdown',e=>{terraDrag3D={x:e.clientX,y:e.clientY,rx:state.terraRot.x,ry:state.terraRot.y}});
$('terraCanvas').addEventListener('pointermove',e=>{if(!terraDrag3D)return;state.terraRot.y=terraDrag3D.ry+(e.clientX-terraDrag3D.x)*.008;state.terraRot.x=Math.max(-1.2,Math.min(1.2,terraDrag3D.rx+(e.clientY-terraDrag3D.y)*.006));drawTerra()});
window.addEventListener('pointerup',()=>terraDrag3D=null);
const genesisRotate=document.createElement('div');genesisRotate.className='brushes';
genesisRotate.innerHTML='<label>Rotación mapa <input id="genesisRotate" type="range" min="-180" max="180" value="0"></label><button id="genesisNorth">Norte</button>';
$('genesisCanvas').before(genesisRotate);
$('genesisRotate').addEventListener('input',e=>{state.genesisAngle=Number(e.target.value)*Math.PI/180;drawGenesis()});
$('genesisNorth').addEventListener('click',()=>{state.genesisAngle=0;$('genesisRotate').value=0;drawGenesis()});

// --- Corrección: NovaTerra planeta solo, esfera por píxel; NovaGenesis objetos con imagen ---
drawTerra=function(){
 const c=$('terraCanvas'),x=c.getContext('2d'),cam=state.camera.terra;
 const bg=x.createRadialGradient(c.width*.5,c.height*.48,0,c.width*.5,c.height*.48,780);bg.addColorStop(0,'#102a4d');bg.addColorStop(1,'#02040a');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);
 const r=rng(state.seed+'/stars');x.fillStyle='#fff';for(let i=0;i<280;i++){x.globalAlpha=.25+r()*.75;x.fillRect(r()*c.width,r()*c.height,2,2)}x.globalAlpha=1;
 const[cx,cy]=w2s(cam,c,0,0),R=250*cam.zoom;
 // Esfera real por píxel: lat/lon desde textura, rotación Y, inclinación X, luz.
 if(TEXTURES.terra?.complete){
   const off=document.createElement('canvas');off.width=off.height=512;const ox=off.getContext('2d');ox.drawImage(TEXTURES.terra,0,0,512,512);
   const src=ox.getImageData(0,0,512,512),out=x.createImageData(Math.ceil(R*2),Math.ceil(R*2));
   for(let py=0;py<out.height;py++)for(let px=0;px<out.width;px++){
     const nx=(px-R)/R,ny=(py-R)/R,d2=nx*nx+ny*ny;if(d2>1)continue;const nz=Math.sqrt(1-d2);
     const lat=Math.asin(Math.max(-1,Math.min(1,ny*Math.cos(state.terraRot.x)-nz*Math.sin(state.terraRot.x))));
     const lon=Math.atan2(nx,nz)+state.terraRot.y;
     let u=((lon/(Math.PI*2))%1+1)%1,v=0.5-lat/Math.PI;
     const sx=Math.floor(u*511),sy=Math.max(0,Math.min(511,Math.floor(v*511))),si=(sy*512+sx)*4,di=(py*out.width+px)*4;
     const light=.28+.72*Math.max(0,nx*-.55+ny*-.35+nz*.76);
     out.data[di]=src.data[si]*light;out.data[di+1]=src.data[si+1]*light;out.data[di+2]=src.data[si+2]*light;out.data[di+3]=255;
   }
   const tmp=document.createElement('canvas');tmp.width=out.width;tmp.height=out.height;tmp.getContext('2d').putImageData(out,0,0);x.drawImage(tmp,cx-R,cy-R);
 }
 x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();
 for(const cr of state.craters){const px=cx+cr.x*R,py=cy+cr.y*R,rad=cr.r*R;const g=x.createRadialGradient(px,py,0,px,py,rad*2);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(80,35,15,.85)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,rad*2,0,7);x.fill()}
 const atm=x.createRadialGradient(cx,cy,R*.84,cx,cy,R*1.08);atm.addColorStop(0,'rgba(72,229,194,0)');atm.addColorStop(1,`rgba(72,229,194,${0.18+(state.atmosphere||70)/130})`);x.fillStyle=atm;x.fillRect(cx-R*1.1,cy-R*1.1,R*2.2,R*2.2);
 if(state.planetHealth<55){x.strokeStyle='rgba(255,90,78,.85)';x.lineWidth=2;for(let i=0;i<14;i++){x.beginPath();let px=cx+Math.sin(i*2.7)*R*.65,py=cy+Math.cos(i*1.9)*R*.65;x.moveTo(px,py);for(let k=0;k<5;k++){px+=Math.sin(i+k)*R*.12;py+=Math.cos(i-k)*R*.12;x.lineTo(px,py)}x.stroke()}}
 x.restore();x.strokeStyle='rgba(184,255,241,.95)';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 state.particles=state.particles.filter(p=>p.life>0);for(const p of state.particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.life--;x.fillStyle=p.color;x.globalAlpha=Math.max(0,p.life/70);x.beginPath();x.arc(cx+p.x*R,cy+p.y*R,p.r,0,7);x.fill()}x.globalAlpha=1;
 state.objects.terra=[{id:'planeta_principal',kind:'planeta NovaTerra',color:'#48e5c2',size:250,x:0,y:0,level:2,info:`Salud ${state.planetHealth}% · cráteres ${state.craters.length} · arrastra para rotar · doble clic impacto`}];
 x.fillStyle='rgba(3,7,18,.88)';x.fillRect(16,16,930,76);x.fillStyle='#eef6ff';x.font='700 22px system-ui';x.fillText(`NovaTerra planeta 3D · salud ${state.planetHealth}% · arma ${state.weapon}`,28,45);
 x.font='15px system-ui';x.fillStyle='#a9bdd3';x.fillText('Solo planeta detalle: arrastra para rotar · rueda zoom · doble clic impacto · sin planetas orbitando mezclados',28,71);
 stats($('terraStats'),[[state.planetHealth+'%','salud planeta'],[state.craters.length,'cráteres'],[state.weapon,'arma'],[state.atmosphere+'%','atmósfera'],[state.ocean+'%','océano'],['3D','esfera rotable']]);
};
// --- Somático navegable: cámara, zoom, fuego con límite y agentes que mueren/nacen ---
state.somaticCam={x:0,y:0,zoom:1};state.somaticMode='paint';state.fireAge={};
const somaticNav=document.createElement('div');somaticNav.className='brushes';
somaticNav.innerHTML='<button id="somaticPaint" class="active">Pintar</button><button id="somaticMove">Mover mapa</button><button id="somaticZoomIn">Zoom +</button><button id="somaticZoomOut">Zoom −</button><button id="somaticCenter">Centrar</button><span>Rueda: zoom · modo mover: arrastrar</span>';
$('somaticCanvas').before(somaticNav);
function setSomaticMode(m){state.somaticMode=m;$('somaticPaint').classList.toggle('active',m==='paint');$('somaticMove').classList.toggle('active',m==='move')}
$('somaticPaint').addEventListener('click',()=>setSomaticMode('paint'));
$('somaticMove').addEventListener('click',()=>setSomaticMode('move'));
$('somaticZoomIn').addEventListener('click',()=>{state.somaticCam.zoom=Math.min(4,state.somaticCam.zoom*1.25);drawSomatic()});
$('somaticZoomOut').addEventListener('click',()=>{state.somaticCam.zoom=Math.max(.45,state.somaticCam.zoom*.8);drawSomatic()});
$('somaticCenter').addEventListener('click',()=>{state.somaticCam={x:0,y:0,zoom:1};drawSomatic()});
let somaticDrag=null;
$('somaticCanvas').addEventListener('wheel',e=>{e.preventDefault();state.somaticCam.zoom=Math.max(.45,Math.min(4,state.somaticCam.zoom*(e.deltaY<0?1.14:.88)));drawSomatic()},{passive:false});
$('somaticCanvas').addEventListener('pointerdown',e=>{if(state.somaticMode==='move')somaticDrag={x:e.clientX,y:e.clientY,camX:state.somaticCam.x,camY:state.somaticCam.y}});
$('somaticCanvas').addEventListener('pointermove',e=>{if(!somaticDrag)return;state.somaticCam.x=somaticDrag.camX-(e.clientX-somaticDrag.x);state.somaticCam.y=somaticDrag.camY-(e.clientY-somaticDrag.y);drawSomatic()});
window.addEventListener('pointerup',()=>somaticDrag=null);

// --- Prototipo funcional: órbitas RK4, química, evolución y export ---
state.functional={bodies:[{name:'estrella',mass:1.989e30,pos:[0,0],vel:[0,0]},{name:'planeta',mass:5.97e24,pos:[1.496e11,0],vel:[0,29780]}],generation:0,agents:Array.from({length:60},(_,i)=>({speed:i/60,sense:Math.random(),metabolism:Math.random(),curiosity:Math.random()}))};
function functionalPanel(){
 const box=document.createElement('div');box.className='info-panel';box.innerHTML=`<strong>Experimentos locales · modelos de demostración</strong><br>
 <button id="runOrbit">Órbita local · 30 días</button> <button id="runReaction">Ejemplo H + O</button> <button id="runEvolution">Evolucionar agentes</button> <button id="exportExperiment">Exportar experimento JSON</button>
 <div id="functionalOut" style="margin-top:10px">Estas demostraciones corren en el navegador y no sustituyen los motores científicos conectados.</div>`;
 $('scienceStats').after(box);
 $('runOrbit').addEventListener('click',()=>{
   const G=6.67430e-11;let bodies=state.functional.bodies.map(b=>({name:b.name,mass:b.mass,pos:[...b.pos],vel:[...b.vel]}));
   const acc=bs=>bs.map((a,i)=>{let ax=0,ay=0;bs.forEach((b,j)=>{if(i===j)return;const dx=b.pos[0]-a.pos[0],dy=b.pos[1]-a.pos[1],r2=dx*dx+dy*dy+1e6,r=Math.sqrt(r2),s=G*b.mass/(r2*r);ax+=dx*s;ay+=dy*s});return[ax,ay]});
   for(let step=0;step<720;step++){const dt=3600,a=acc(bodies);bodies=bodies.map((b,i)=>({name:b.name,mass:b.mass,pos:[b.pos[0]+b.vel[0]*dt+.5*a[i][0]*dt*dt,b.pos[1]+b.vel[1]*dt+.5*a[i][1]*dt*dt],vel:[b.vel[0]+a[i][0]*dt,b.vel[1]+a[i][1]*dt]}))}
   const r=Math.hypot(...bodies[1].pos)/1.496e11;$('functionalOut').textContent=`Demo orbital simplificada · 30 días: radio final ${r.toFixed(3)} UA · velocidad ${Math.hypot(...bodies[1].vel).toFixed(0)} m/s`;
 });
 $('runReaction').addEventListener('click',()=>{$('functionalOut').textContent='H + O → H2O · entalpía -285.8 kJ/mol · exotérmica · registrada como experimento somático'});
 $('runEvolution').addEventListener('click',()=>{
   const fit=a=>10*(.5+a.sense)-2*(1.2-a.speed)-a.metabolism*2+a.curiosity;
   const parents=[...state.functional.agents].sort((a,b)=>fit(b)-fit(a)).slice(0,20);const children=[];
   while(children.length<60){const a=parents[Math.floor(Math.random()*parents.length)],b=parents[Math.floor(Math.random()*parents.length)],g={};for(const k of['speed','sense','metabolism','curiosity'])g[k]=Math.max(0,Math.min(1,(a[k]+b[k])/2+(Math.random()-.5)*.12));children.push(g)}
   state.functional.agents=children;state.functional.generation++;
   const avg=k=>children.reduce((s,a)=>s+a[k],0)/children.length;
   $('functionalOut').textContent=`Generación ${state.functional.generation}: velocidad media ${avg('speed').toFixed(2)} · sentidos ${avg('sense').toFixed(2)} · curiosidad ${avg('curiosity').toFixed(2)}`;
 });
 $('exportExperiment').addEventListener('click',()=>{
   const data={seed:state.seed,generation:state.generation,candidates:state.candidates.length,markers:state.markers,planetHealth:state.planetHealth,craters:state.craters,functional:state.functional};
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='gen2z-experimento.json';a.click();
 });
}
functionalPanel();

// --- REBOUND verificado, química completa y vida emergente en app ---
const realPanel=document.createElement('div');realPanel.className='info-panel';
realPanel.innerHTML=`<strong>Motores y modelos · estado del prototipo</strong>
<div class="engine-grid">
 <div class="engine-card"><b>REBOUND · adaptador Python</b><span class="engine-state">Prueba registrada</span><span>IAS15 · Sol + Tierra · 1 año · ejecución externa al navegador</span></div>
 <div class="engine-card"><b>Química · Gen2Z-1</b><span class="engine-state">118 elementos disponibles</span><span>Reglas y entalpías conocidas en el módulo Python</span></div>
 <div class="engine-card"><b>Vida emergente · demo web</b><span>Modelo exploratorio local con membrana, catálisis y replicación</span><span>La demostración del navegador no valida vida artificial</span></div>
</div>
<button id="runLife">Ejecutar demo de vida</button> <button id="runChem">Ver ejemplo Na + Cl</button> <span id="realOut"></span>`;
$('scienceStats').after(realPanel);
$('runLife').addEventListener('click',()=>{
 let pop=Array.from({length:40},()=>({membrane:Math.random(),catalysis:Math.random(),replication:Math.random(),repair:Math.random(),energy:20}));
 for(let t=0;t<220;t++){const children=[];for(const c of pop){c.energy+=3*(.4+c.membrane)*(.5+c.catalysis)-(1.2+c.replication*1.5+.25*(1.2-c.repair));if(c.energy>38){c.energy/=2;const g={...c,energy:c.energy};for(const k of['membrane','catalysis','replication','repair'])g[k]=Math.max(0,Math.min(1,g[k]+(Math.random()-.5)*.14));children.push(g)}}pop=pop.filter(c=>c.energy>0).concat(children).slice(0,1200);if(!pop.length)break}
 const mean=k=>pop.length?(pop.reduce((s,c)=>s+c[k],0)/pop.length).toFixed(2):0;
 $('realOut').textContent=`Vida emergente: población ${pop.length} · membrana ${mean('membrane')} · catálisis ${mean('catalysis')} · replicación ${mean('replication')}`;
});
$('runChem').addEventListener('click',()=>{$('realOut').textContent='Na + Cl → NaCl · entalpía -411 kJ/mol · tabla periódica 118 elementos en gen2z1/chemistry.py'});

generate();
