document.getElementById('year').textContent=new Date().getFullYear();

// Demo directory: only Brigadier Mahmood Iqbal is the named tribute subject.
// Other entries are sample profiles, not verified officer records.
const officers = [
 {name:'Brigadier Mahmood Iqbal', detail:'Featured birthday tribute', featured:true},
 {name:'Colonel Ahmed Raza', detail:'Sample profile • demonstration only'},
 {name:'Colonel Usman Tariq', detail:'Sample profile • demonstration only'},
 {name:'Colonel Saad Ali', detail:'Sample profile • demonstration only'},
 {name:'Colonel Hamza Shah', detail:'Sample profile • demonstration only'}
];
const input=document.getElementById('searchInput');
const suggestions=document.getElementById('suggestions');
const form=document.getElementById('officerSearch');
function renderSuggestions(query=''){
 const q=query.trim().toLowerCase();
 const matches=officers.filter(o=>o.name.toLowerCase().includes(q));
 suggestions.innerHTML='';
 matches.forEach(o=>{
  const b=document.createElement('button');b.type='button';b.className='suggestion';
  b.innerHTML=`${o.name}<small>${o.detail}</small>`;
  b.addEventListener('click',()=>{input.value=o.name;suggestions.classList.remove('open');if(o.featured)openBirthday();else alert('This is a sample directory entry. Add verified officer details before publishing.');});
  suggestions.appendChild(b);
 });
 suggestions.classList.toggle('open',matches.length>0);
}
input.addEventListener('focus',()=>renderSuggestions(input.value));
input.addEventListener('input',()=>renderSuggestions(input.value));
form.addEventListener('submit',e=>{e.preventDefault();renderSuggestions(input.value);const first=suggestions.querySelector('button');if(first)first.click();});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))suggestions.classList.remove('open');});

const overlay=document.getElementById('birthdayOverlay');
const canvas=document.getElementById('fireworksCanvas');
const ctx=canvas.getContext('2d');
let particles=[],rockets=[],animationId=null,fireworkTimer=null,audioContext=null;
function resizeCanvas(){canvas.width=window.innerWidth*devicePixelRatio;canvas.height=window.innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);}
window.addEventListener('resize',resizeCanvas);
function burst(x,y){
 const colors=['#f7d35c','#ffffff','#a8c99a','#e7a84a','#d9e8cb'];
 for(let i=0;i<75;i++){
  const angle=Math.random()*Math.PI*2,speed=1.2+Math.random()*5;
  particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:55+Math.random()*30,max:85,color:colors[Math.floor(Math.random()*colors.length)],size:1+Math.random()*2.4});
 }
}
function launchRocket(){
 const x=80+Math.random()*(window.innerWidth-160),targetY=70+Math.random()*(window.innerHeight*.48);
 rockets.push({x,y:window.innerHeight+10,targetY,v:5+Math.random()*3});
}
function animateFireworks(){
 ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
 rockets=rockets.filter(r=>{r.y-=r.v;ctx.beginPath();ctx.arc(r.x,r.y,2.2,0,Math.PI*2);ctx.fillStyle='#f5d56d';ctx.fill();if(r.y<=r.targetY){burst(r.x,r.y);return false;}return true;});
 particles=particles.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.985;p.vy*=.985;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();return p.life>0;});
 ctx.globalAlpha=1;
 if(overlay.classList.contains('active'))animationId=requestAnimationFrame(animateFireworks);
}
function openBirthday(){
 overlay.classList.add('active');overlay.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 resizeCanvas();particles=[];rockets=[];
 for(let i=0;i<5;i++)setTimeout(launchRocket,i*250);
 animationId=requestAnimationFrame(animateFireworks);
 fireworkTimer=setInterval(()=>{launchRocket();if(Math.random()>.45)launchRocket();},700);
}
function closeBirthday(){
 overlay.classList.remove('active');overlay.setAttribute('aria-hidden','true');document.body.style.overflow='';
 cancelAnimationFrame(animationId);clearInterval(fireworkTimer);particles=[];rockets=[];
 if(audioContext&&audioContext.state!=='closed')audioContext.close();audioContext=null;
 document.getElementById('playMusic').textContent='♫ Play Birthday Song';
}
document.getElementById('closeBirthday').addEventListener('click',closeBirthday);
const melody=[
 [392,.32],[392,.32],[440,.64],[392,.64],[523,.64],[494,1.0],
 [392,.32],[392,.32],[440,.64],[392,.64],[587,.64],[523,1.0],
 [392,.32],[392,.32],[784,.64],[659,.64],[523,.64],[494,.64],[440,1.0],
 [698,.32],[698,.32],[659,.64],[523,.64],[587,.64],[523,1.1]
];
async function playBirthdayTune(){
 const btn=document.getElementById('playMusic');
 try{
  if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();
  await audioContext.resume();
  btn.textContent='♫ Playing Birthday Song';
  let t=audioContext.currentTime+.08;
  melody.forEach(([freq,dur])=>{
   const osc=audioContext.createOscillator(),gain=audioContext.createGain();
   osc.type='triangle';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,t);
   gain.gain.exponentialRampToValueAtTime(.12,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+dur*.88);
   osc.connect(gain);gain.connect(audioContext.destination);osc.start(t);osc.stop(t+dur);
   t+=dur+.06;
  });
  setTimeout(()=>{if(btn.isConnected&&overlay.classList.contains('active'))btn.textContent='♫ Play Birthday Song';},13000);
 }catch(e){btn.textContent='Audio unavailable in this browser';}
}
document.getElementById('playMusic').addEventListener('click',playBirthdayTune);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('active'))closeBirthday();});
