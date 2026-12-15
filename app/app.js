const $ = (id) => document.getElementById(id);
const state = { seed: 'gen2z-demo', candidates: [], systems: [], markers: [], brush: 'life', somatic: [], timer: null, tick: 0 };

function hashSeed(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = hashSeed(seed); return () => { a += 0x6D2B79F5; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp01 = x => Math.max(0, Math.min(1, x));
const grammars = ['graph_rewrite','field_equation','automaton_network','particle_interaction','hybrid_mutated'];
function vector(r, grammar) {
  const bias = {graph_rewrite:{information:.15},field_equation:{stability:.15},automaton_network:{information:.1},particle_interaction:{matter:.15,chemistry:.1},hybrid_mutated:{chemistry:.08,information:.08}}[grammar] || {};
  const v = {}; for (const k of ['energy','matter','stability','chemistry','information','time']) v[k] = clamp01((r()+r()+r())/3 + (bias[k]||0));
  v.uncertainty = .15 + r()*.45; return v;
}
function classify(v, evidence=[]) {
  const ev = new Set(evidence);
  if (ev.has('replication') && ev.has('variation') && ev.has('selection') && v.information >= .45) return 5;
  if (ev.has('compartments') && ev.has('catalysis') && v.chemistry >= .55 && v.information >= .25) return 4;
  if (v.chemistry >= .75 && v.energy >= .45 && v.matter >= .45) return 3;
  return (v.energy>=.45 && v.matter>=.45 && v.stability>=.45 && v.time>=.35 && v.chemistry>=.3 && v.information>=.12) ? 2 : 1;
}
function generate() {
  state.generation=(state.generation||0)+1; state.seed = ($('seed').value || 'gen2z-demo') + (state.generation>1 ? '-g'+state.generation : ''); log('Generando universo...');
  const n = Number($('candidates').value);
  state.candidates = [];
  for (let i=0;i<n;i++) {
    const grammar = grammars[i % grammars.length];
    const r = rng(`${state.seed}/${grammar}/${i}`);
    const v = vector(r, grammar);
    const complexity = (v.chemistry+v.information+v.stability)/3;
    let failure = null;
    if (v.stability < .18) failure = 'collapse'; else if (v.energy < .2 || v.matter < .2) failure = 'sterile'; else if (complexity < .28) failure = 'trivial';
    state.candidates.push({id:`sub_${i}`, grammar, v, complexity, failure, level:classify(v), x:r(), y:r(), h:(v.energy+v.matter+v.stability)/3});
  }
  const viable = state.candidates.filter(c=>!c.failure).sort((a,b)=>b.level-a.level || b.complexity-a.complexity);
  state.systems = viable.slice(0,10).map((sub,idx)=>{
    const r = rng(`${state.seed}/novaterra/${sub.id}`);
    const bodies = Array.from({length:3+Math.floor(r()*5)},(_,b)=>{
      const v = vector(r, sub.grammar);
      for (const k of ['energy','matter','stability','chemistry','information','time']) v[k]=clamp01(.55*v[k]+.45*sub.v[k]);
      const evidence=[]; if(v.chemistry>.72)evidence.push('complex_chemistry'); if(v.chemistry>.8&&v.information>.55)evidence.push('compartments','catalysis');
      return {id:`body_${idx}_${b}`, orbit:.16+b*.11+r()*.04, angle:r()*Math.PI*2, size:7+r()*18, v, evidence, level:classify(v,evidence)};
    });
    return {id:`solar_${idx}`, substrate:sub.id, bodies};
  });
  state.markers = state.systems.flatMap(sys=>sys.bodies.map(body=>({target:body.id, system:sys.id, level:body.level, evidence:body.evidence.length?body.evidence:['fertility_vector'], uncertainty:body.v.uncertainty, v:body.v})));
  resetSomatic(false);
  renderAll();
  log(`Universo generado: ${viable.length}/${n} viables, ${state.markers.length} marcadores Atlas.`);
}
function log(msg){ $('log').textContent = msg; }
function stats(el, items){ el.innerHTML = items.map(([v,l])=>`<div class="card"><b>${v}</b><span>${l}</span></div>`).join(''); }
function drawGenesis(){
  const c=$('genesisCanvas'), x=c.getContext('2d'); x.clearRect(0,0,c.width,c.height);
  const grad=x.createLinearGradient(0,0,0,c.height); grad.addColorStop(0,'#071426'); grad.addColorStop(1,'#03060c'); x.fillStyle=grad; x.fillRect(0,0,c.width,c.height);
  const cols=72, rows=42, cw=c.width/cols, ch=c.height/rows, r=rng(state.seed+'/relief');
  const heights=[]; for(let j=0;j<rows;j++){heights[j]=[]; for(let i=0;i<cols;i++){heights[j][i]=Math.sin(i*.23+j*.11)*.22+Math.cos(j*.31-i*.07)*.18+r()*.35;}}
  for(let j=rows-1;j>=0;j--) for(let i=0;i<cols;i++){
    const h=heights[j][i], px=i*cw, py=j*ch - h*34;
    const hue=205-h*95, light=18+h*34;
    x.fillStyle=`hsl(${hue} 75% ${light}%)`;
    x.beginPath(); x.moveTo(px,py+ch); x.lineTo(px+cw/2,py); x.lineTo(px+cw,py+ch); x.lineTo(px+cw/2,py+ch+10); x.closePath(); x.fill();
    x.strokeStyle='rgba(255,255,255,.045)'; x.stroke();
  }
  for(const cand of state.candidates.filter(c=>!c.failure).slice(0,260)){
    const px=cand.x*c.width, py=cand.y*c.height - cand.h*38;
    x.fillStyle=cand.level>=4?'#ff8bd1':cand.level===3?'#ffd166':cand.level===2?'#48e5c2':'#7aa2ff';
    x.beginPath(); x.arc(px,py,cand.level>=3?4:2.6,0,7); x.fill();
    if(cand.level>=3){x.strokeStyle='rgba(255,255,255,.65)';x.beginPath();x.arc(px,py,9,0,7);x.stroke();}
  }
  x.fillStyle='#eef6ff'; x.font='700 24px system-ui'; x.fillText('NovaGenesis universo · galaxias · cúmulos · agujeros negros · antimateria · seedmap semi-3D',24,38);
  const viable=state.candidates.filter(c=>!c.failure).length, fertile=state.candidates.filter(c=>c.level>=2).length;
  stats($('genesisStats'),[[state.candidates.length,'candidatos'],[viable,'viables'],[fertile,'fértiles o mejor'],[state.candidates.filter(c=>c.failure==='collapse').length,'colapsos'],[state.candidates.filter(c=>c.failure==='sterile').length,'estériles'],[state.candidates.filter(c=>c.failure==='trivial').length,'triviales']]);
}
function drawTerra(){
  const c=$('terraCanvas'), x=c.getContext('2d'); x.clearRect(0,0,c.width,c.height);
  const sys=state.systems[0]; if(!sys)return;
  const cx=c.width*.42, cy=c.height*.52;
  const sg=x.createRadialGradient(cx,cy,0,cx,cy,90); sg.addColorStop(0,'#fff3b0'); sg.addColorStop(.35,'#ffb703'); sg.addColorStop(1,'rgba(255,183,3,0)'); x.fillStyle=sg; x.beginPath();x.arc(cx,cy,90,0,7);x.fill();
  x.fillStyle='#ffd166'; x.beginPath();x.arc(cx,cy,34,0,7);x.fill();
  sys.bodies.forEach((b,i)=>{
    const radius=90+b.orbit*620;
    x.strokeStyle='rgba(160,190,255,.28)'; x.beginPath(); x.ellipse(cx,cy,radius,radius*.42,0,0,7); x.stroke();
    const px=cx+Math.cos(b.angle)*radius, py=cy+Math.sin(b.angle)*radius*.42;
    const pg=x.createRadialGradient(px-b.size*.3,py-b.size*.3,1,px,py,b.size); pg.addColorStop(0,'#ffffff'); pg.addColorStop(.35,b.level>=2?'#48e5c2':'#7aa2ff'); pg.addColorStop(1,'#10233f'); x.fillStyle=pg; x.beginPath();x.arc(px,py,b.size,0,7);x.fill();
    x.fillStyle='#eef6ff'; x.font='700 15px system-ui'; x.fillText(`${b.id} · N${b.level}`,px+b.size+6,py+4);
    // mini relief strip
    const bx=880, by=70+i*72; x.fillStyle='rgba(255,255,255,.08)'; x.fillRect(bx,by,250,48);
    for(let k=0;k<24;k++){const h=8+Math.abs(Math.sin(k*.7+i))*30*b.v.stability; x.fillStyle=b.level>=2?'#48e5c2':'#4d7cff'; x.fillRect(bx+8+k*9,by+44-h,6,h);}
    x.fillStyle='#eef6ff'; x.fillText(`relieve ${b.id}`,bx+8,by+16);
  });
  x.fillStyle='#eef6ff'; x.font='700 24px system-ui'; x.fillText(`NovaTerra detalle ${sys.id} · estrella · planetas · agujeros negros/blancos · sustrato ${sys.substrate}`,24,38);
  stats($('terraStats'),[[state.systems.length,'sistemas solares'],[state.markers.length,'planetas marcados'],[state.markers.filter(m=>m.level>=2).length,'fértiles o mejor'],[state.markers.filter(m=>m.level>=4).length,'prebióticos+'],['REBOUND','adaptador objetivo'],['contrato','unidades/semilla/coste']]);
}
const brushes=[['life','Vida'],['water','Agua'],['energy','Energía'],['rock','Roca'],['fire','Fuego'],['ice','Hielo'],['H','H'],['He','He'],['C','C'],['N','N'],['O','O'],['Fe','Fe'],['Au','Au'],['dna','ADN'],['rna','ARN'],['antimatter','Antimateria'],['blackhole','Agujero negro'],['disaster','Desastre'],['erase','Borrar']];
function resetSomatic(render=true){
  const cols=96, rows=52, r=rng(state.seed+'/somatic');
  state.somatic=Array.from({length:rows},(_,j)=>Array.from({length:cols},(_,i)=>{
    const n=Math.sin(i*.18)+Math.cos(j*.22)+r();
    return n>1.25?'rock':n>.75?'water':n>.45?'life':'empty';
  }));
  state.tick=0; if(render)drawSomatic();
}
function drawSomatic(){
  const c=$('somaticCanvas'), x=c.getContext('2d'), rows=state.somatic.length, cols=state.somatic[0].length, cw=c.width/cols, ch=c.height/rows;
  const colors={empty:'#12243a',water:'#1d7ed6',life:'#37d67a',energy:'#ffd166',rock:'#8d99ae',fire:'#ff5a4e',ice:'#bde0fe',H:'#ffffff',He:'#ffe5ec',C:'#343a40',N:'#4d7cff',O:'#ff5a4e',Fe:'#b08968',Au:'#ffd700',dna:'#ff8bd1',rna:'#c77dff',antimatter:'#00f5d4',blackhole:'#000000',disaster:'#ff006e'};
  x.clearRect(0,0,c.width,c.height);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const cell=state.somatic[j][i]; x.fillStyle=colors[cell]; const lift=cell==='rock'?5:cell==='life'?3:0; x.fillRect(i*cw,j*ch-lift,cw-1,ch-1+lift);}
  const counts={}; state.somatic.flat().forEach(v=>counts[v]=(counts[v]||0)+1);
  $('somaticStats').textContent=`tick ${state.tick} · vida ${counts.life||0} · agua ${counts.water||0} · energía ${counts.energy||0} · fuego ${counts.fire||0}`;
}
function somaticStep(){
  const rows=state.somatic.length, cols=state.somatic[0].length, next=state.somatic.map(r=>[...r]), r=rng(state.seed+'/somatic/'+state.tick);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const neigh=[]; for(const [dj,di] of [[1,0],[-1,0],[0,1],[0,-1]]) {const jj=j+dj,ii=i+di; if(jj>=0&&jj<rows&&ii>=0&&ii<cols)neigh.push(state.somatic[jj][ii]);}
    const cell=state.somatic[j][i];
    if(cell==='fire' && neigh.includes('water')) next[j][i]='rock';
    else if(cell==='empty' && neigh.filter(v=>v==='life').length>=2 && neigh.includes('water') && r()<.55) next[j][i]='life';
    else if(cell==='life' && neigh.includes('fire') && r()<.7) next[j][i]='fire';
    else if(cell==='ice' && neigh.includes('energy') && r()<.5) next[j][i]='water';
    else if(cell==='water' && neigh.includes('ice') && r()<.25) next[j][i]='ice';
  }
  state.somatic=next; state.tick++; drawSomatic();
}
function drawAtlas(){
  $('atlasList').innerHTML=state.markers.slice().sort((a,b)=>b.level-a.level).map(m=>`<article class="marker level-${m.level}"><h3>${m.target} · nivel ${m.level}</h3><p>${m.system}</p><small>Evidencia: ${m.evidence.join(', ')}<br>Incertidumbre: ${m.uncertainty.toFixed(2)}<br>Refutación: repetir con semilla nueva y evidencia independiente.</small></article>`).join('');
}
function drawE66(){
  const c=$('e66Canvas'), x=c.getContext('2d'); x.clearRect(0,0,c.width,c.height);
  const viable=state.candidates.filter(c=>!c.failure);
  const score=c=>.22*c.v.energy+.22*c.v.matter+.18*c.v.stability+.2*c.v.chemistry+.12*c.v.information+.06*c.v.time-.08*c.v.uncertainty+.1*c.complexity;
  const modes=[['E66 crudo',[...viable].sort((a,b)=>score(b)-score(a))],['Placebo',[...viable].sort(()=>rng(state.seed+'placebo')()-.5)],['Sin E66',[...viable].sort((a,b)=>b.complexity-a.complexity)],['Lesionado',[...viable].sort((a,b)=>(b.complexity+Math.sin(hashSeed(b.id))*.2)-(a.complexity+Math.sin(hashSeed(a.id))*.2))]];
  modes.forEach(([name,ranked],i)=>{
    const sel=ranked.slice(0,60), fertile=sel.filter(c=>c.level>=2).length, niches=new Set(sel.map(c=>c.grammar+'/'+c.level)).size;
    const y=70+i*82; x.fillStyle='#eef6ff'; x.font='700 20px system-ui'; x.fillText(name,30,y);
    x.fillStyle='rgba(255,255,255,.12)'; x.fillRect(220,y-24,760,34);
    x.fillStyle=i===0?'#48e5c2':i===1?'#ff5a4e':i===2?'#4d7cff':'#ffd166'; x.fillRect(220,y-24,760*fertile/60,34);
    x.fillStyle='#eef6ff'; x.fillText(`${fertile}/60 fértiles · ${niches} nichos`,1000,y);
  });
  stats($('scienceStats'),[['100','semillas prueba objetivo'],['REBOUND','primer adaptador'],['procedencia','ciencia estructurada'],['coste/hallazgo','métrica obligatoria'],['NO-GO','primario todavía'],['GO','Gen2Z-1 condicionado']]);
}
function renderAll(){drawGenesis();drawTerra();drawSomatic();drawAtlas();drawE66();}
document.querySelectorAll('.tabs button').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active')); $('tab-'+btn.dataset.tab).classList.add('active'); renderAll();
}));
$('candidates').addEventListener('input',e=>$('candidatesOut').textContent=e.target.value);
$('anti').addEventListener('input',e=>$('antiOut').textContent=e.target.value+'%');
$('generate').addEventListener('click',generate);
$('extract').addEventListener('click',()=>{const best=[...state.markers].sort((a,b)=>b.level-a.level)[0]; log(best?`Extraído ${best.target} nivel ${best.level} a Laboratorio Somático con cápsula de contexto.`:'Sin marcadores.'); document.querySelector('[data-tab="somatico"]').click();});
$('brushes').innerHTML=brushes.map(([id,label])=>`<button data-brush="${id}" class="${id==='life'?'active':''}">${label}</button>`).join('');
document.querySelectorAll('[data-brush]').forEach(btn=>btn.addEventListener('click',()=>{state.brush=btn.dataset.brush;document.querySelectorAll('[data-brush]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');}));
$('somaticCanvas').addEventListener('pointerdown',e=>{
  const rect=e.target.getBoundingClientRect(), cols=state.somatic[0].length, rows=state.somatic.length;
  const i=Math.floor((e.clientX-rect.left)/rect.width*cols), j=Math.floor((e.clientY-rect.top)/rect.height*rows);
  for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const jj=j+dj,ii=i+di; if(jj>=0&&jj<rows&&ii>=0&&ii<cols)state.somatic[jj][ii]=state.brush==='erase'?'empty':state.brush;}
  drawSomatic(); log(`Intervención somática registrada: pincel ${state.brush} en ${i},${j}.`);
});
$('somaticStep').addEventListener('click',somaticStep);
$('somaticReset').addEventListener('click',()=>resetSomatic(true));
$('somaticRun').addEventListener('click',e=>{if(state.timer){clearInterval(state.timer);state.timer=null;e.target.textContent='Auto';}else{state.timer=setInterval(somaticStep,180);e.target.textContent='Parar';}});
// --- Mapa vivo interactivo: cámara, zoom, arrastre, clic e información ---
state.camera={genesis:{x:0,y:0,zoom:1},terra:{x:0,y:0,zoom:1}};
state.mapObjects={genesis:[],terra:[]};
state.selected=null;
state.animTick=0;
const WORLD={w:2600,h:1700};
function worldToScreen(cam,canvas,x,y){return [canvas.width/2+(x-cam.x)*cam.zoom,canvas.height/2+(y-cam.y)*cam.zoom];}
function screenToWorld(cam,canvas,x,y){return [cam.x+(x-canvas.width/2)/cam.zoom,cam.y+(y-canvas.height/2)/cam.zoom];}
function buildGenesisObjects(){
  const r=rng(state.seed+'/objects'); const objs=[];
  const kinds=[['galaxia','#7aa2ff',26],['cúmulo de galaxias','#bde0fe',38],['agujero negro','#000000',22],['antimateria','#00f5d4',18],['nebulosa','#c77dff',30]];
  for(let i=0;i<90;i++){const [kind,color,size]=kinds[i%kinds.length];objs.push({id:`obj_${i}`,kind,color,size,x:r()*WORLD.w-WORLD.w/2,y:r()*WORLD.h-WORLD.h/2,level:1+Math.floor(r()*4),info:`${kind} procedural · semilla ${state.seed} · Atlas/E66 activo`});}
  state.candidates.filter(c=>!c.failure&&c.level>=2).slice(0,160).forEach((c,i)=>objs.push({id:c.id,kind:c.level>=4?'planeta prebiótico':c.level===3?'planeta químico':'planeta fértil',color:c.level>=4?'#ff8bd1':c.level===3?'#ffd166':'#48e5c2',size:9+c.level*3,x:c.x*WORLD.w-WORLD.w/2,y:c.y*WORLD.h-WORLD.h/2,level:c.level,info:`${c.grammar} · complejidad ${c.complexity.toFixed(2)} · incertidumbre ${c.v.uncertainty.toFixed(2)}`}));
  state.mapObjects.genesis=objs;
}
function drawGenesis(){
  buildGenesisObjects();
  const c=$('genesisCanvas'),x=c.getContext('2d'),cam=state.camera.genesis;
  x.clearRect(0,0,c.width,c.height); x.fillStyle='#030712'; x.fillRect(0,0,c.width,c.height);
  const tile=54, r=rng(state.seed+'/relief-live');
  const heights=new Map();
  const heightAt=(i,j)=>{const k=i+','+j; if(!heights.has(k))heights.set(k,Math.sin(i*.32+j*.17)*.45+Math.cos(j*.27-i*.11)*.35+((hashSeed(state.seed+k)%100)/100-.5)*.5); return heights.get(k);};
  const [wx0,wy0]=screenToWorld(cam,c,0,0),[wx1,wy1]=screenToWorld(cam,c,c.width,c.height);
  const i0=Math.floor(wx0/tile)-1,i1=Math.ceil(wx1/tile)+1,j0=Math.floor(wy0/tile)-1,j1=Math.ceil(wy1/tile)+1;
  for(let j=j1;j>=j0;j--)for(let i=i0;i<=i1;i++){
    const h=heightAt(i,j),[px,py]=worldToScreen(cam,c,i*tile,j*tile),w=tile*cam.zoom,hh=tile*.58*cam.zoom,lift=h*34*cam.zoom;
    const hue=218-h*105,light=15+Math.max(0,h)*30;
    x.fillStyle=`hsl(${hue} 78% ${light}%)`;x.beginPath();x.moveTo(px,py+hh-lift);x.lineTo(px+w/2,py-lift);x.lineTo(px+w,py+hh-lift);x.lineTo(px+w/2,py+hh+12*cam.zoom-lift);x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.07)';x.stroke();
  }
  const t=Date.now()/700;
  for(const o of state.mapObjects.genesis){
    const [px,py]=worldToScreen(cam,c,o.x,o.y); if(px<-80||py<-80||px>c.width+80||py>c.height+80)continue;
    const pulse=1+Math.sin(t+hashSeed(o.id)%10)*.12,rad=o.size*cam.zoom*pulse;
    const g=x.createRadialGradient(px,py,0,px,py,rad*2.4);g.addColorStop(0,o.color);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,rad*2.4,0,7);x.fill();
    x.fillStyle=o.color;x.beginPath();x.arc(px,py,Math.max(3,rad*.45),0,7);x.fill();
    x.strokeStyle=state.selected===o.id?'#ffffff':'rgba(255,255,255,.55)';x.lineWidth=state.selected===o.id?3:1;x.beginPath();x.arc(px,py,rad,0,7);x.stroke();
    if(cam.zoom>.72){x.fillStyle='#eef6ff';x.font='700 13px system-ui';x.fillText(o.kind,px+rad+4,py+4);}
  }
  x.fillStyle='rgba(3,7,18,.78)';x.fillRect(16,16,760,44);x.fillStyle='#eef6ff';x.font='700 22px system-ui';x.fillText(`NovaGenesis vivo · zoom ${cam.zoom.toFixed(2)} · semilla ${state.seed}`,28,45);
  const viable=state.candidates.filter(c=>!c.failure).length,fertile=state.candidates.filter(c=>c.level>=2).length;
  stats($('genesisStats'),[[state.candidates.length,'candidatos'],[viable,'viables'],[fertile,'fértiles o mejor'],[state.mapObjects.genesis.length,'objetos clicables'],[cam.zoom.toFixed(2),'zoom'],['vivo','arrastra / rueda / clic']]);
}
function drawTerra(){
  const c=$('terraCanvas'),x=c.getContext('2d'),cam=state.camera.terra,sys=state.systems[0]; if(!sys)return;
  x.clearRect(0,0,c.width,c.height);x.fillStyle='#030712';x.fillRect(0,0,c.width,c.height);
  const objs=[{id:'estrella_principal',kind:'estrella',color:'#ffd166',size:42,x:0,y:0,level:0,info:'Estrella central · flujo energético del sistema'}];
  sys.bodies.forEach((b,i)=>{const radius=180+b.orbit*1050,ang=b.angle+Date.now()/9000*(1/(1+i*.35));objs.push({id:b.id,kind:b.level>=2?'planeta fértil':'planeta',color:b.level>=2?'#48e5c2':'#7aa2ff',size:b.size+8,x:Math.cos(ang)*radius,y:Math.sin(ang)*radius*.46,level:b.level,info:`Nivel ${b.level} · evidencia ${b.evidence.join(', ')||'vector fertilidad'} · incertidumbre ${b.v.uncertainty.toFixed(2)}`});});
  objs.push({id:'agujero_negro_local',kind:'agujero negro',color:'#000000',size:30,x:760,y:-330,level:0,info:'Agujero negro local · lente gravitacional y disco de acreción'});
  objs.push({id:'agujero_blanco_local',kind:'agujero blanco',color:'#ffffff',size:26,x:-780,y:330,level:0,info:'Agujero blanco teórico · salida de materia/energía, hipótesis marcada'});
  state.mapObjects.terra=objs;
  for(const b of sys.bodies){const radius=180+b.orbit*1050,[cx,cy]=worldToScreen(cam,c,0,0);x.strokeStyle='rgba(160,190,255,.3)';x.beginPath();x.ellipse(cx,cy,radius*cam.zoom,radius*.46*cam.zoom,0,0,7);x.stroke();}
  for(const o of objs){const [px,py]=worldToScreen(cam,c,o.x,o.y),rad=o.size*cam.zoom;const g=x.createRadialGradient(px,py,0,px,py,rad*2.6);g.addColorStop(0,o.color);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,rad*2.6,0,7);x.fill();x.fillStyle=o.color;x.beginPath();x.arc(px,py,Math.max(4,rad*.55),0,7);x.fill();x.strokeStyle=state.selected===o.id?'#fff':'rgba(255,255,255,.6)';x.beginPath();x.arc(px,py,rad,0,7);x.stroke();x.fillStyle='#eef6ff';x.font='700 14px system-ui';x.fillText(`${o.kind} ${o.id}`,px+rad+5,py+4);}
  x.fillStyle='rgba(3,7,18,.78)';x.fillRect(16,16,820,44);x.fillStyle='#eef6ff';x.font='700 22px system-ui';x.fillText(`NovaTerra detalle vivo · ${sys.id} · zoom ${cam.zoom.toFixed(2)}`,28,45);
  stats($('terraStats'),[[state.systems.length,'sistemas solares'],[state.markers.length,'planetas marcados'],[state.markers.filter(m=>m.level>=2).length,'fértiles o mejor'],[objs.length,'objetos clicables'],['Atlas+E66','base común'],['REBOUND','adaptador objetivo']]);
}
function attachMap(canvasId,key,infoId){
  const canvas=$(canvasId);let drag=null,moved=false;
  canvas.addEventListener('wheel',e=>{e.preventDefault();const cam=state.camera[key];cam.zoom=Math.max(.28,Math.min(4.5,cam.zoom*(e.deltaY<0?1.14:.88)));renderAll();},{passive:false});
  canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,camX:state.camera[key].x,camY:state.camera[key].y};moved=false;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;state.camera[key].x=drag.camX-dx/state.camera[key].zoom;state.camera[key].y=drag.camY-dy/state.camera[key].zoom;renderAll();});
  canvas.addEventListener('pointerup',e=>{
    if(drag&&!moved){const rect=canvas.getBoundingClientRect(),mx=(e.clientX-rect.left)*canvas.width/rect.width,my=(e.clientY-rect.top)*canvas.height/rect.height,cam=state.camera[key];
      let best=null,bestD=1e9;for(const o of state.mapObjects[key]){const [px,py]=worldToScreen(cam,canvas,o.x,o.y),d=Math.hypot(px-mx,py-my);if(d<bestD){bestD=d;best=o;}}
      if(best&&bestD<70){state.selected=best.id;$(infoId).innerHTML=`<strong>${best.kind} · ${best.id}</strong><br>${best.info}<br><small>Atlas vivo · E66 base · clic registrado · nivel ${best.level}</small>`;log(`Seleccionado ${best.kind} ${best.id}`);}
    }
    drag=null;renderAll();
  });
}
attachMap('genesisCanvas','genesis','genesisInfo');
attachMap('terraCanvas','terra','terraInfo');
document.querySelectorAll('[data-zoom]').forEach(btn=>btn.addEventListener('click',()=>{const [key,dir]=btn.dataset.zoom.split(':');state.camera[key].zoom=Math.max(.28,Math.min(4.5,state.camera[key].zoom*(dir==='1'?1.25:.8)));renderAll();}));
document.querySelectorAll('[data-reset]').forEach(btn=>btn.addEventListener('click',()=>{state.camera[btn.dataset.reset]={x:0,y:0,zoom:1};renderAll();}));
setInterval(()=>{if(document.querySelector('#tab-novagenesis.active')||document.querySelector('#tab-novaterra.active'))renderAll();},900);

generate();
