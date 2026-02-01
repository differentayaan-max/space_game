const text = document.getElementById("layer-text");
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function type(msg, speed = 70) {
  text.className = "";
  text.innerHTML = "";
  for (let c of msg) {
    text.innerHTML += c;
    await sleep(speed);
  }
}

async function logs(lines) {
  text.className = "log";
  text.innerHTML = "";
  for (let l of lines) {
    text.innerHTML += l + "\n";
    await sleep(350);
  }
}

async function loader(label) {
  text.className = "";
  text.innerHTML = `
    <div style="font-size:14px; opacity:0.7; letter-spacing:2px;">
      ${label.toUpperCase()}
    </div>
    <div id="bar-wrap">
      <div id="bar"></div>
    </div>
    <div id="sub" style="font-size:13px; opacity:0.5; margin-top:10px;">
      Initializing…
    </div>
  `;

  const bar = document.getElementById("bar");
  const sub = document.getElementById("sub");

  let p = 0;

  while (p < 100) {
    let step = Math.random() * 6 + 1;

    if (p > 70 && Math.random() < 0.25) {
      step = -Math.random() * 12;
      sub.textContent = "Re-synchronizing…";
    } else {
      sub.textContent = [
        "Compiling shaders…",
        "Optimizing memory…",
        "Finalizing pipeline…",
        "Validating assets…"
      ][Math.floor(Math.random() * 4)];
    }

    p = Math.max(0, Math.min(100, p + step));
    bar.style.width = `${p}%`;

    await sleep(120 + Math.random() * 220);
  }

  sub.textContent = "Complete";
  await sleep(400);
}

async function blackout(ms=800) {
  text.innerHTML = "";
  await sleep(ms);
}

async function finalReveal() {
  document.body.style.cursor = "none";
  text.innerHTML = "";

  await sleep(300);

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  await glitchBurst(250);

  const ctx2 = canvas.getContext("2d");
  const img = Assets.stickbug;
  const scale = Math.max(
    canvas.width / img.width,
    canvas.height / img.height
  );
  const x = (canvas.width - img.width * scale) / 2;
  const y = (canvas.height - img.height * scale) / 2;

  ctx2.drawImage(
    img,
    x,
    y,
    img.width * scale,
    img.height * scale
  );
}
