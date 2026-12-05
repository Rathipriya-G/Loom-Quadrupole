(() => {
"use strict";
const canvas=document.getElementById("game"),ctx=canvas.getContext("2d");
const $=id=>document.getElementById(id);
const W=1000,H=610,TAU=Math.PI*2;
const path1=[{x:75,y:310},{x:190,y:310},{x:255,y:230},{x:390,y:230},{x:455,y:350},{x:590,y:350},{x:665,y:270},{x:825,y:270},{x:910,y:310}];
const path2=[{x:65,y:305},{x:155,y:305},{x:215,y:205},{x:335,y:205},{x:395,y:340},{x:505,y:340},{x:565,y:230},{x:680,y:230},{x:740,y:365},{x:845,y:365},{x:925,y:305}];
const nodeDefs=[{x:270,y:230,name:"A / ENTRY"},{x:600,y:350,name:"B / BEND"},{x:790,y:270,name:"C / EXIT"}];
let level=1,state="title",ions=[],particles=[],threads=[],delivered=0,lost=0,spawned=0,spawnTimer=0,last=0,raf=0,selected=0,phase=0,strength=62,polarity=[1,-1,-1,1],score=0,pausedFrom="playing",chutes=[0,0],outputChoice=0,flash=0;
const TOTAL=8;
function reset(l=level,show=true){level=l;state=show?"ready":"playing";ions=[];particles=[];threads=[];delivered=0;lost=0;spawned=0;spawnTimer=.5;selected=0;phase=0;strength=62;polarity=[1,-1,-1,1];score=0;chutes=[0,0];outputChoice=0;flash=0;
 if(level===2){threads=[{x:285,y:290,w:145,h:18,a:.25,s:1.1},{x:625,y:300,w:170,h:16,a:-.5,s:-.8},{x:780,y:170,w:120,h:14,a:.7,s:1.2}];}
 $("strength").value=62;$("strengthValue").textContent="62%";$("strengthMeter").style.width="62%";
 $("levelName").textContent=level===1?"LEVEL 01 / CALIBRATION CHAMBER":"LEVEL 02 / THE DOUBLE LOOM";
 $("stageHint").textContent=level===1?"FOCUS THE ION STREAM":"BALANCE BOTH OUTPUT CHUTES";
 $("objective").textContent=level===1?"Guide 8 ions through the winding tube":"Deliver 10 ions; the chutes balance automatically";
 $("chutePanel").classList.toggle("hidden",level===1);
 document.querySelectorAll(".level-tab").forEach(b=>b.classList.toggle("active",Number(b.dataset.level)===level));
 $("overlay").classList.toggle("hidden",!show);if(show)overlay(level===1?"BEFORE YOU START":"LEVEL 2 BRIEFING",level===1?"LEVEL 1 · CALIBRATION CHAMBER":"LEVEL 2 · THE DOUBLE LOOM",level===1?"1. Select the node nearest the bend. 2. Press SPACE or ALTERNATE FIELD to reverse the poles. 3. Adjust field strength with the slider. Guide 8 ions to the collector; 3 lost ions end the run.":"EASY MODE: Select a node and tune the field as in Level 1. Ions move more slowly and the two output chutes balance automatically. Avoid the moving warp threads, but a brief touch is not always fatal. Deliver 10 ions; you can lose up to 4.","START LEVEL "+level);
 updateUI();draw();
}
function overlay(eyebrow,title,text,button){$("overlayEyebrow").textContent=eyebrow;$("overlayTitle").textContent=title;$("overlayText").textContent=text;$("startBtn").textContent=button+"  →";$("overlay").classList.remove("hidden");}
function start(){if(state==="intermission"){nextLevel();return;}if(state==="won"||state==="lost"){restart();return;}if(state==="ready"||state==="title"){state="playing";$("overlay").classList.add("hidden");}else if(state==="paused"){state="playing";$("overlay").classList.add("hidden");}if(state!=="playing")return;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);updateUI();}
function restart(){reset(level,false);last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);}
function nextLevel(){reset(2,false);last=performance.now();raf=requestAnimationFrame(loop);}
function togglePhase(){phase^=1;polarity=polarity.map(v=>-v);flash=.25;updateUI();}
function selectNode(delta){selected=(selected+delta+(level===1?2:3))%(level===1?2:3);updateUI();}
function togglePole(i){polarity[i]*=-1;updateUI();}
function updateUI(){$("nodeName").textContent=selected===0?"A / ENTRY":selected===1?"B / BEND":"C / EXIT";$("phaseLabel").textContent=phase?"PHASE B":"PHASE A";document.querySelectorAll(".pole").forEach((b,i)=>{b.classList.toggle("positive",polarity[i]>0);b.classList.toggle("negative",polarity[i]<0);b.querySelector("b").textContent=polarity[i]>0?"+":"−";});$("delivered").textContent=delivered;$("lost").textContent=lost;$("inFlight").textContent=ions.length;$("chuteA").textContent=chutes[0];$("chuteB").textContent=chutes[1];let total=Math.max(1,chutes[0]+chutes[1]);$("balanceA").style.width=(chutes[0]/total*100)+"%";$("balanceB").style.width=(chutes[1]/total*100)+"%";$("stateLabel").textContent=state.toUpperCase();}
function addIon(){const total=level===1?TOTAL:10;if(spawned>=total)return;ions.push({x:pathFor().points[0].x,y:pathFor().points[0].y,t:0,offset:(Math.random()-.5)*8,speed:level===1?.105:.082,r:7,phase:Math.random()*TAU,output:Math.random()>.5?1:0});spawned++;}
function pathFor(){return {points:level===1?path1:path2};}
function samplePath(t){const p=pathFor().points;let lengths=[],sum=0;for(let i=0;i<p.length-1;i++){let d=Math.hypot(p[i+1].x-p[i].x,p[i+1].y-p[i].y);lengths.push(d);sum+=d;}let target=Math.max(0,Math.min(.9999,t))*sum;for(let i=0;i<lengths.length;i++){if(target<=lengths[i]){let a=p[i],b=p[i+1],f=target/lengths[i],x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f,dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy);return{x,y,nx:-dy/n,ny:dx/n,angle:Math.atan2(dy,dx)};}target-=lengths[i];}return{...p[p.length-1],nx:0,ny:1,angle:0};}
function fieldAt(x,y){const n=nodeDefs[selected],dx=x-n.x,dy=y-n.y,a=Math.atan2(dy,dx),electrodes=[-Math.PI/2,0,Math.PI/2,Math.PI];let field=0;for(let i=0;i<4;i++)field+=polarity[i]*Math.cos(a-electrodes[i]);let align=Math.cos(2*(a-phase*Math.PI/2));return (field/4)*align*(strength/100)*1.8;}
function update(dt){if(state!=="playing")return;spawnTimer-=dt;if(spawnTimer<=0&&spawned<(level===1?TOTAL:10)){addIon();spawnTimer=level===1?1.15:1.05;}
 if(level===2)threads.forEach(t=>{t.a+=t.s*dt*.25;t.x+=Math.sin(t.a)*dt*12;});
 for(let i=ions.length-1;i>=0;i--){let ion=ions[i],p=samplePath(ion.t),f=fieldAt(p.x,p.y);let node=nodeDefs[selected],near=Math.exp(-Math.hypot(p.x-node.x,p.y-node.y)/145);let steering=f*near*10;ion.offset+=(steering-ion.offset*.42)*dt*2.5;ion.t+=ion.speed*dt;let pos=samplePath(ion.t);ion.x=pos.x+pos.nx*ion.offset;ion.y=pos.y+pos.ny*ion.offset;
 if(Math.abs(ion.offset)>(level===2?42:27)){ions.splice(i,1);lost++;burst(ion.x,ion.y,"#e17e79");continue;}
 if(level===2&&threads.some(t=>Math.abs(ion.x-t.x)<t.w*.48&&Math.abs(ion.y-t.y)<t.h+7)&&Math.random()<.22){ions.splice(i,1);lost++;burst(ion.x,ion.y,"#e17e79");continue;}
 if(ion.t>=1){ions.splice(i,1);delivered++;if(level===2){const route=chutes[0]<=chutes[1]?0:1;chutes[route]++;outputChoice=route;}burst(ion.x,ion.y,"#d7ad70");}
 }
 particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;});particles=particles.filter(p=>p.life>0);flash=Math.max(0,flash-dt);updateUI();
 const total=level===1?TOTAL:10;if(delivered>=total){if(level===1){state="intermission";overlay("LEVEL 01 COMPLETE","A perfect first weave.","All eight ions reached the collector. The double loom is ready — two chutes, three nodes and moving warp threads.","ENTER LEVEL 2");$("stateLabel").textContent="LEVEL CLEAR";}else if(Math.abs(chutes[0]-chutes[1])<=2){state="won";overlay("LOOM STABILIZED","The weave is balanced.","Both output chutes are flowing within tolerance. You mastered the Loom Quadrupole.","PLAY AGAIN");$("stateLabel").textContent="VICTORY";}else{state="lost";overlay("FLOW IMBALANCE","The loom is unstable.","The output flow needs another attempt. Restart and keep tuning the field.","RETRY LEVEL 2");$("stateLabel").textContent="FAILED";}}
 if(lost>=(level===2?5:3)&&state==="playing"){state="lost";overlay("FIELD COLLAPSE","The ions drifted away.","Too many ions drifted away. Select the nearest node, adjust the field strength, and try again.","RETRY LEVEL "+level);$("stateLabel").textContent="FAILED";}
 if(state!=="playing")updateUI();
}
function burst(x,y,color){for(let i=0;i<12;i++){let a=Math.random()*TAU,s=25+Math.random()*70;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.35+Math.random()*.4,max:.75,color});}}
function line(x1,y1,x2,y2,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function draw(){ctx.clearRect(0,0,W,H);let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#1b2730");bg.addColorStop(1,"#171b27");ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 // loom grid and woven border
 ctx.save();ctx.globalAlpha=.12;for(let x=20;x<W;x+=34)line(x,0,x,H,"#a7b2a6",.5);for(let y=18;y<H;y+=34)line(0,y,W,y,"#a7b2a6",.5);ctx.restore();
 ctx.strokeStyle="#a7835444";ctx.lineWidth=12;ctx.strokeRect(8,8,W-16,H-16);ctx.strokeStyle="#d7ad7040";ctx.lineWidth=1;ctx.strokeRect(17,17,W-34,H-34);
 drawTube();drawNodes();if(level===2)drawThreads();drawIons();drawParticles();drawChutes();drawHUD();
}
function drawTube(){const p=pathFor().points;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);p.slice(1).forEach(v=>ctx.lineTo(v.x,v.y));ctx.strokeStyle="#0c111a";ctx.lineWidth=52;ctx.stroke();ctx.strokeStyle="#65716e";ctx.lineWidth=35;ctx.stroke();ctx.strokeStyle="#263b3c";ctx.lineWidth=27;ctx.stroke();ctx.setLineDash([5,12]);ctx.strokeStyle="#d7ad7060";ctx.lineWidth=1.5;ctx.stroke();ctx.setLineDash([]);
 // fine warp stitches
 for(let t=.04;t<.98;t+=.035){let q=samplePath(t);line(q.x-q.nx*13,q.y-q.ny*13,q.x+q.nx*13,q.y+q.ny*13,"#b89c6d66",1);}
 let start=p[0],end=p[p.length-1];drawPort(start.x,start.y,"ION SOURCE");drawPort(end.x,end.y,level===1?"COLLECTOR":"SPLIT OUTPUT");}
function drawPort(x,y,label){ctx.fillStyle="#101720";ctx.strokeStyle="#d7ad70";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,22,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle="#d7ad70";ctx.beginPath();ctx.arc(x,y,8,0,TAU);ctx.fill();ctx.fillStyle="#b4b6b2";ctx.font="9px monospace";ctx.textAlign="center";ctx.fillText(label,x,y-31);}
function drawNodes(){nodeDefs.slice(0,level===1?2:3).forEach((n,i)=>{let active=i===selected;ctx.save();ctx.translate(n.x,n.y);ctx.strokeStyle=active?"#e6c58c":"#73817d";ctx.lineWidth=active?2.5:1.3;ctx.setLineDash([4,5]);ctx.beginPath();ctx.arc(0,0,57,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#222c34";ctx.beginPath();ctx.arc(0,0,34,0,TAU);ctx.fill();ctx.strokeStyle=active?"#d7ad70":"#6d817d";ctx.stroke();let angles=[-Math.PI/2,0,Math.PI/2,Math.PI];angles.forEach((a,j)=>{let x=Math.cos(a)*43,y=Math.sin(a)*43;ctx.fillStyle=polarity[j]>0?"#70cbb7":"#e1847d";ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=active?12:4;ctx.beginPath();ctx.arc(x,y,9,0,TAU);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle="#16202a";ctx.font="bold 10px monospace";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(polarity[j]>0?"+":"−",x,y);});ctx.fillStyle=active?"#f0d5a5":"#9ba69f";ctx.font="10px monospace";ctx.textAlign="center";ctx.fillText("NODE "+String.fromCharCode(65+i),0,76);if(active){ctx.strokeStyle="#d7ad70";ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,64+Math.sin(performance.now()/200)*3,0,TAU);ctx.stroke();}ctx.restore();});}
function drawThreads(){threads.forEach((t,i)=>{ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.a);ctx.strokeStyle="#d18b79";ctx.lineWidth=3;ctx.shadowColor="#d18b79";ctx.shadowBlur=9;for(let j=-3;j<=3;j++){ctx.beginPath();ctx.moveTo(-t.w/2,j*4);ctx.bezierCurveTo(-t.w/4,j*4+8,t.w/4,j*4-8,t.w/2,j*4);ctx.stroke();}ctx.shadowBlur=0;ctx.restore();});}
function drawIons(){ions.forEach(i=>{ctx.save();ctx.shadowColor="#8ce5d0";ctx.shadowBlur=18;ctx.fillStyle="#9cebd8";ctx.beginPath();ctx.arc(i.x,i.y,i.r,0,TAU);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle="#e5fff6";ctx.lineWidth=1;ctx.beginPath();ctx.arc(i.x,i.y,i.r+4,0,TAU);ctx.stroke();ctx.restore();});}
function drawParticles(){particles.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,3,3);});ctx.globalAlpha=1;}
function drawChutes(){if(level===1)return;let p=path2[path2.length-1];ctx.fillStyle=outputChoice===0?"#32645c":"#243d3b";ctx.fillRect(p.x-10,p.y-43,68,34);ctx.fillStyle=outputChoice===1?"#d7ad70":"#806342";ctx.fillRect(p.x-10,p.y+10,68,34);ctx.fillStyle="#d9f4eb";ctx.font="bold 10px monospace";ctx.fillText("A",p.x+17,p.y-22);ctx.fillStyle="#211b15";ctx.fillText("B",p.x+17,p.y+31);ctx.fillStyle="#b7b9c1";ctx.font="8px monospace";ctx.fillText("CLICK TO ROUTE",p.x+23,p.y+59);}
function drawHUD(){ctx.fillStyle="#e1d3b7";ctx.font="10px monospace";ctx.textAlign="left";ctx.fillText(level===1?"CALIBRATION ARRAY  /  2 NODES":"DUAL-OUTPUT ARRAY  /  3 NODES",35,48);ctx.textAlign="right";ctx.fillStyle="#9ba79f";ctx.fillText("FIELD "+(phase?"B":"A")+"  ·  "+strength+"%",965,48);ctx.fillStyle="#d7ad70";ctx.fillRect(35,58,Math.max(0,ions.length*15),3);ctx.textAlign="left";ctx.fillStyle="#9ba79f";ctx.font="9px monospace";ctx.fillText("FIELD POLARITY  "+polarity.map(v=>v>0?"+":"−").join("  "),35,80);if(flash>0){ctx.globalAlpha=flash*2;ctx.fillStyle="#b8f5e3";ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;}}
function loop(now){let dt=Math.min(.035,(now-last)/1000||0);last=now;update(dt);draw();if(state==="playing")raf=requestAnimationFrame(loop);}
function canvasClick(e){const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let hit=-1;nodeDefs.slice(0,level===1?2:3).forEach((n,i)=>{if(Math.hypot(x-n.x,y-n.y)<65)hit=i;});if(hit>=0){selected=hit;updateUI();return;}if(level===2&&x>850&&y>240&&y<370){outputChoice=y<305?0:1;draw();return;}}
document.querySelectorAll(".pole").forEach(b=>b.addEventListener("click",()=>togglePole(Number(b.dataset.pole))));
$("alternateBtn").addEventListener("click",togglePhase);$("prevNode").addEventListener("click",()=>selectNode(-1));$("nextNode").addEventListener("click",()=>selectNode(1));
$("strength").addEventListener("input",e=>{strength=Number(e.target.value);$("strengthValue").textContent=strength+"%";$("strengthMeter").style.width=strength+"%";});
$("startBtn").addEventListener("click",()=>{if(state==="intermission")nextLevel();else start();});
$("restartBtn").addEventListener("click",restart);
$("pauseBtn").addEventListener("click",()=>{if(state==="playing"){state="paused";overlay("SIMULATION PAUSED","Take a breath.","Your ion stream is held in place. Resume when you're ready.","RESUME");cancelAnimationFrame(raf);updateUI();}else if(state==="paused"){start();}});
document.querySelectorAll(".level-tab").forEach(b=>b.addEventListener("click",()=>{reset(Number(b.dataset.level),true);}));
canvas.addEventListener("click",canvasClick);
window.addEventListener("keydown",e=>{if(["Space","ArrowLeft","ArrowRight"].includes(e.code))e.preventDefault();if(e.code==="Space"&&state==="playing")togglePhase();if(e.code==="ArrowLeft"&&state==="playing"){strength=Math.max(20,strength-5);$("strength").value=strength;$("strengthValue").textContent=strength+"%";$("strengthMeter").style.width=strength+"%";}if(e.code==="ArrowRight"&&state==="playing"){strength=Math.min(100,strength+5);$("strength").value=strength;$("strengthValue").textContent=strength+"%";$("strengthMeter").style.width=strength+"%";}if(e.key.toLowerCase()==="a"&&state==="playing")selectNode(-1);if(e.key.toLowerCase()==="d"&&state==="playing")selectNode(1);if(e.key.toLowerCase()==="r")restart();if(e.key==="Enter"){if(state==="ready"||state==="title")start();else if(state==="intermission")nextLevel();else if(state==="won"||state==="lost")restart();}});
reset(1,true);
})();