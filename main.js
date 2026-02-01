const cinematic = document.getElementById("cinematic");
const loader = document.getElementById("loader");
const fill = document.getElementById("fill");
const log = document.getElementById("log");
const stickbug = document.getElementById("stickbug");
const cutscene = document.getElementById("cutscene");
const glitchCanvas = document.getElementById("glitch");
const particleCanvas = document.getElementById("particles");
const clickSound = document.getElementById("click-sound");
const alarmSound = document.getElementById("alarm-sound");

glitchCanvas.width = particleCanvas.width = window.innerWidth;
glitchCanvas.height = particleCanvas.height = window.innerHeight;
const gCtx = glitchCanvas.getContext("2d");
const pCtx = particleCanvas.getContext("2d");

const sleep = ms => new Promise(r=>setTimeout(r, ms));

// ==== PARTICLE EFFECT ====
let particles=[];
let hackerRunning = false;
let hackerInterval = null;
let gpuInterval = null;
let gpuMode = 0;
let gpuTemp = 58;
let gpuBox = null;
// ==== VIRUS MESSAGE SYSTEM ====
let virusBox = null;
let virusInterval = null;
let virusMode = 0;

function createVirusBox(){
  virusBox = document.createElement("div");
  virusBox.style.position = "fixed";
  virusBox.style.top = "20px";
  virusBox.style.right = "20px";
  virusBox.style.padding = "14px 18px";
  virusBox.style.fontFamily = "monospace";
  virusBox.style.fontSize = "14px";
  virusBox.style.background = "rgba(0,0,0,0.85)";
  virusBox.style.border = "2px solid #ffaa00";
  virusBox.style.color = "#ffaa00";
  virusBox.style.zIndex = "10000";
  virusBox.style.borderRadius = "6px";
  virusBox.style.boxShadow = "0 0 20px rgba(255,170,0,0.5)";
  virusBox.style.opacity = "0";
  virusBox.style.transition = "opacity 0.4s";
  document.body.appendChild(virusBox);
}

function startVirusMessage(){
  if(!virusBox) createVirusBox();

  virusBox.style.opacity = "1";

  virusInterval = setInterval(() => {
    if(virusMode === 1){
      virusBox.style.borderColor = "#ffaa00";
      virusBox.style.color = "#ffaa00";
      virusBox.innerHTML =
        "⚠ SECURITY SCAN IN PROGRESS<br>" +
        "STATUS: ANALYZING FILES";
    }

    if(virusMode === 2){
      virusBox.style.borderColor = "#ff3b3b";
      virusBox.style.color = "#ff3b3b";
      virusBox.style.boxShadow = "0 0 24px rgba(255,59,59,0.7)";
      virusBox.innerHTML =
        "🛑 VIRUS DETECTED<br>" +
        "THREAT: UNKNOWN.MEM_CORE<br>" +
        "ACTION REQUIRED";

      if(Math.random() < 0.25) glitchBurst(120);
    }

    if(virusMode === 3){
      virusBox.style.borderColor = "#ff0000";
      virusBox.style.color = "#ff0000";
      virusBox.style.boxShadow = "0 0 35px rgba(255,0,0,0.9)";
      virusBox.innerHTML =
        "☠ CRITICAL SYSTEM BREACH<br>" +
        "MULTIPLE THREATS ACTIVE<br>" +
        "IMMEDIATE SHUTDOWN ADVISED";

      virusBox.style.opacity =
        virusBox.style.opacity === "1" ? "0.4" : "1";

      if(Math.random() < 0.4) glitchBurst(180);
    }
  }, 600);
}

function stopVirusMessage(){
  clearInterval(virusInterval);
  virusInterval = null;
  if(virusBox){
    virusBox.remove();
    virusBox = null;
  }
}

// 🎮 MAIN CONTROLLER
function vmesg(state){
  if(state === 0){
    stopVirusMessage();
  } else {
    virusMode = state;
    if(!virusInterval) startVirusMessage();
  }
}
function createGpuBox(){
  gpuBox = document.createElement("div");
  gpuBox.style.position = "fixed";
  gpuBox.style.top = "12px";
  gpuBox.style.left = "12px";
  gpuBox.style.padding = "10px 14px";
  gpuBox.style.fontFamily = "monospace";
  gpuBox.style.fontSize = "13px";
  gpuBox.style.background = "rgba(0,0,0,0.75)";
  gpuBox.style.border = "1px solid #00ff9c";
  gpuBox.style.color = "#00ff9c";
  gpuBox.style.zIndex = "9999";
  gpuBox.style.borderRadius = "6px";
  gpuBox.style.boxShadow = "0 0 12px rgba(0,255,156,0.3)";
  document.body.appendChild(gpuBox);
}
function startGpuMonitor(){
  if(!gpuBox) createGpuBox();

  gpuInterval = setInterval(() => {
    if(gpuMode === 1){
      gpuTemp += Math.random()*1.2 - 0.6;
      gpuTemp = Math.min(Math.max(gpuTemp,50),70);

      gpuBox.style.color = "#00ff9c";
      gpuBox.style.borderColor = "#00ff9c";
      gpuBox.innerHTML =
        "GPU TEMP: " + gpuTemp.toFixed(1) + "°C<br>" +
        "STATUS: NOMINAL";
    }

    if(gpuMode === 2){
      gpuTemp += Math.random()*4 + 1;
      gpuTemp = Math.min(gpuTemp, 98);

      gpuBox.style.color = "#ff2e2e";
      gpuBox.style.borderColor = "#ff2e2e";
      gpuBox.style.boxShadow = "0 0 18px rgba(255,46,46,0.6)";

      gpuBox.innerHTML =
        "⚠ GPU TEMP: " + gpuTemp.toFixed(1) + "°C<br>" +
        "STATUS: OVERHEATING";

      if(Math.random() < 0.25) glitchBurst(120);
    }
  }, 500);
}
function stopGpuMonitor(){
  clearInterval(gpuInterval);
  gpuInterval = null;
  gpuTemp = 58;
  if(gpuBox){
    gpuBox.remove();
    gpuBox = null;
  }
}
function gput(state){
  if(state === 0){
    stopGpuMonitor();
  } else {
    gpuMode = state;
    if(!gpuInterval) startGpuMonitor();
  }
}
gput(1);
for(let i=0;i<120;i++){  // more particles for longer runtime
  particles.push({
    x: Math.random()*particleCanvas.width,
    y: Math.random()*particleCanvas.height,
    vx:(Math.random()-0.5)*1.4,
    vy:(Math.random()-0.5)*1.4,
    size: Math.random()*3+1
  });
}
function drawParticles(){
  pCtx.clearRect(0,0,particleCanvas.width,particleCanvas.height);
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0)p.x=particleCanvas.width;
    if(p.x>particleCanvas.width)p.x=0;
    if(p.y<0)p.y=particleCanvas.height;
    if(p.y>particleCanvas.height)p.y=0;
    pCtx.fillStyle="rgba(0,255,255,0.6)";
    pCtx.fillRect(p.x,p.y,p.size,p.size);
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ==== CINEMATIC TEXT ====
async function showText(text,duration=1500){
  cinematic.innerHTML="";
  for(let i=0;i<text.length;i++){
    cinematic.innerHTML+=text[i];
    if(i%2===0) clickSound.play();
    await sleep(50);
  }
  cinematic.style.opacity=1;
  await sleep(duration);
  cinematic.style.opacity=0;
  await sleep(400);
}

// ==== CUTSCENE ZOOM EFFECT ====
async function showCutscene(img,duration=3000){
  cutscene.src=img;
  cutscene.style.transform="scale(1.1)";
  cutscene.style.opacity=1;
  await sleep(duration);
  cutscene.style.transform="scale(1)";
  cutscene.style.opacity=0;
  await sleep(300);
}

// ==== GLITCH EFFECT ====
function glitchBurst(ms=300){
  const t=setInterval(()=>{
    gCtx.fillStyle=`rgba(255,255,255,${Math.random()*0.08})`;
    gCtx.fillRect(Math.random()*glitchCanvas.width,
                  Math.random()*glitchCanvas.height,
                  Math.random()*200,Math.random()*6);
  },30);
  setTimeout(()=>{
    clearInterval(t);
    gCtx.clearRect(0,0,glitchCanvas.width,glitchCanvas.height);
  },ms);
}
function startHackerEffect(){
  hackerRunning = true;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@";
  const columns = Math.floor(glitchCanvas.width / 20);
  const drops = Array(columns).fill(1);

  hackerInterval = setInterval(() => {
    if(!hackerRunning) return;

    gCtx.fillStyle = "rgba(0,0,0,0.15)";
    gCtx.fillRect(0,0,glitchCanvas.width,glitchCanvas.height);

    gCtx.fillStyle = "#00ff9c";
    gCtx.font = "16px monospace";

    for(let i=0;i<drops.length;i++){
      const text = chars[Math.floor(Math.random()*chars.length)];
      gCtx.fillText(text, i*20, drops[i]*20);

      if(drops[i]*20 > glitchCanvas.height || Math.random() > 0.95){
        drops[i] = 0;
      }
      drops[i]++;
    }

    // random terminal flash
    if(Math.random() < 0.15){
      log.textContent =
        ">> ACCESSING NODE_" +
        Math.floor(Math.random()*9999) +
        " :: STATUS=BREACHED";
    }

    // occasional glitch
    if(Math.random() < 0.2) glitchBurst(120);

  }, 50);
}
function stopHackerEffect(){
  hackerRunning = false;
  clearInterval(hackerInterval);
  gCtx.clearRect(0,0,glitchCanvas.width,glitchCanvas.height);
}
function hackerEf(state){
  if(state === 1) startHackerEffect();
  else stopHackerEffect();
}
async function silence(state){
    await sleep (state)
}
// ==== LOADER SEQUENCE ====
async function loaderSequence(){
  loader.style.opacity=1;
  let progress=0;
  const logs=[
    "Initializing Aurora Engine…","Mapping memory modules…",
    "Compiling shaders…","Synchronizing world layers…",
    "Validating operator credentials…","Aligning temporal frames…",
    "Finalizing pipeline…","Optimizing runtime modules…",
    "Securing network nodes…","Calibrating sensors…","Preparing quantum matrix…",
    "Loading AI subroutines…","Activating core protocols…","Decrypting archives…",
    "Testing temporal integrity…","Scanning anomaly patterns…",
    "Loading auxiliary modules…","Encrypting backup layers…","Analyzing system flux…",
    "Calibrating gravity nodes…","Verifying quantum locks…","Initializing reactor core…"
  ];

  while(progress<100){
    let step=Math.random()*3+2;
    if(progress>50 && Math.random()<0.3) step=-Math.random()*6;
    progress=Math.min(Math.max(progress+step,0),100);
    fill.style.width=progress+"%";
    log.textContent=logs[Math.floor(Math.random()*logs.length)];
    if(Math.random()<0.25) glitchBurst(150);
    if(Math.random()<0.3) clickSound.play();
    await sleep(200+Math.random()*200);
  }
  log.textContent="Complete.";
  await sleep(800);
}

// ==== FIX CORRUPTED PLAYER SEQUENCE ====
async function fixCorruptedPlayer(){
  loader.style.opacity = 1;   // reuse loader visuals
  fill.style.width = "0%";
  let progress = 0;

  // Suspenseful recovery logs
  const logs = [
    "Detecting corrupted player modules…",
    "Isolating unstable threads…",
    "Reconstructing memory fragments…",
    "Scanning for temporal anomalies…",
    "Decrypting lost operator data…",
    "Aligning quantum coordinates…",
    "Reinitializing neural core…",
    "Compensating for unstable reality nodes…",
    "Repairing AI interface…",
    "Restoring operator privileges…",
    "Syncing with Aurora Engine…",
    "Final integrity check…",
    "Applying emergency patches…",
    "Stabilizing corrupted sequences…",
    "Backup protocols engaged…",
    "Corrupted player fully restored…"
  ];

  while(progress < 100){
    let step = Math.random() * 3 + 2;
    if(progress > 50 && Math.random() < 0.3) step = -Math.random() * 6;
    progress = Math.min(Math.max(progress + step, 0), 100);
    fill.style.width = progress + "%";

    // Show random recovery log
    log.textContent = logs[Math.floor(Math.random() * logs.length)];

    // Occasional glitch effect
    if(Math.random() < 0.25) glitchBurst(150);
    
    // Play click sounds to mimic system processing
    if(Math.random() < 0.4) clickSound.play();

    await sleep(200 + Math.random() * 200);
  }

  log.textContent = "Player restored successfully.";
  await sleep(1200); // dramatic pause before next step
}
// ==== FIX ENEMY CORRUPTED SEQUENCE ====
async function fixEnemyCorrupted(){
  loader.style.opacity = 1;
  fill.style.width = "0%";
  let progress = 0;

  const logs = [
    "Detecting corrupted enemy modules…",
    "Tracing rogue signals…",
    "Isolating unstable subroutines…",
    "Decrypting forbidden AI archives…",
    "Re-aligning neural interference…",
    "Stabilizing erratic combat algorithms…",
    "Scanning for latent threat vectors…",
    "Applying containment protocols…",
    "Reconstructing corrupted strategy cores…",
    "Synchronizing enemy behavior with Aurora Engine…",
    "Final integrity assessment…",
    "Sealing rogue access points…",
    "Deploying countermeasure routines…",
    "Enemy AI stabilized…",
    "All threat nodes neutralized…"
  ];

  while(progress < 100){
    let step = Math.random() * 3 + 2;
    if(progress > 50 && Math.random() < 0.3) step = -Math.random() * 6;
    progress = Math.min(Math.max(progress + step, 0), 100);
    fill.style.width = progress + "%";

    // Show random recovery log
    log.textContent = logs[Math.floor(Math.random() * logs.length)];

    // Glitch effect for suspense
    if(Math.random() < 0.3) glitchBurst(150);

    // Click sounds for realism
    if(Math.random() < 0.4) clickSound.play();

    await sleep(200 + Math.random() * 200);
  }

  log.textContent = "Enemy AI restored successfully.";
  await sleep(1200); // pause for cinematic tension
}

// ==== FINAL REVEAL ====
// ==== FINAL REVEAL (SHAKING MELTDOWN) ====
async function finalReveal(){
  cinematic.style.opacity = 0;
  loader.style.opacity = 0;

  // hard glitch hit
  glitchBurst(900);

  // show image
  stickbug.style.display = "block";
  stickbug.style.position = "fixed";
  stickbug.style.left = "50%";
  stickbug.style.top = "50%";
  stickbug.style.transform = "translate(-50%, -50%) scale(1)";
  stickbug.style.transition = "none";
  stickbug.style.zIndex = "99999";

  // silence before chaos (brain-reset moment)
  await sleep(600);

  // SHAKE SEQUENCE
  let shakeTime = 0;
  const shakeInterval = setInterval(() => {
    shakeTime += 1;

    const x = (Math.random() - 0.5) * 40;
    const y = (Math.random() - 0.5) * 40;
    const rot = (Math.random() - 0.5) * 10;
    const scale = 1 + Math.random() * 0.08;

    stickbug.style.transform =
      `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`;

    // random glitch hits
    if(Math.random() < 0.4) glitchBurst(120);

    // terminal panic text
    if(Math.random() < 0.3){
      log.textContent =
        "!! SYSTEM FAILURE :: REALITY OVERRIDDEN";
    }

    // stop after ~2 seconds
    if(shakeTime > 40){
      clearInterval(shakeInterval);

      // FINAL SNAP (clean reveal)
      stickbug.style.transition = "transform 0.2s";
      stickbug.style.transform =
        "translate(-50%, -50%) scale(1)";

      log.textContent = "You just got stick bugged.";
    }
  }, 50);
}

// ==== RUN INTRO (extended version) ====
(async function runIntro(){
  // Cinematic intro sequence
  await showText("ORBITAL FOX INTERACTIVE",2200);
  await showText("AURORA ENGINE 5.2",2000);
  await showCutscene("bg1.png",4500);
  await showText("In a world fractured by corruption...",2400);
  await showText("Shadows gather in silence...",2000); // suspense text
  await showCutscene("bg2.png",4500);
  await showText("You are the last operator...",2400);
  await showText("Reality itself is unstable...",2400);
  await showText("The system trembles...",2000); // suspense text
  await sleep(1200);

  // Loader sequence ~50s now
  await loaderSequence();

  // Additional suspense tease
  await showText("Synchronization complete...",1800);
  await sleep(1200);
  await showText("I feel wrong")
  await sleep(1200)
  await showText("i will start the virus scanning just in case")
  vmesg(1)
  await sleep(1200)
  await showText("Looks like the player is corrupted")
  await sleep(1200)
  await showText("let me fix this")
  await sleep(1200)
  await fixCorruptedPlayer()
  await sleep(1200)
  await showText("…but something is still wrong ",2000);
  await sleep(1200)
  await showText("Oh no!")
  await showText("The enemies are corrupted again")
  await sleep(1200)
  await showText("I can fix this")
  await sleep(1200)
  await fixEnemyCorrupted()
  await showText("I think something is happening....")
  await sleep(1200)
  hackerEf(1)
  vmesg(2)
  gput(2);
  await showText("Virus breached")
  alarmSound.play(); // alarm goes off here
  await sleep(999)
  await showText("activating .........")
  vmesg(3)
  await sleep(1500)
  await showText("failed...")
  await sleep(150); // longer pause
  await showText("last thing the virus name is STi....")
  await sleep(1000)
  await showText("!@!12tued!@1")
  await sleep(1000)
  // Stick bug reveal
  hackerEf(0)
  gput(0);
  vmesg(0)
  await silence(1000);
  await finalReveal();
})();
