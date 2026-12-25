const $ = id => document.getElementById(id);
const canvas = $("screen");
const context = canvas.getContext("2d");

let scenes = [];
let currentIndex = 0;
let animationFrame = 0;
let previewRun = 0;
let previewPlayer = null;
let exporting = false;

function status(message) { $("status").textContent = message; }

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

function currentScene() {
  return {
    character: $("character").value,
    background: $("background").value,
    action: $("action").value,
    caption: $("caption").value || "Keep learning!",
    duration: Number($("duration").value)
  };
}

function safe(text) {
  return String(text).replace(/[&<>]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[character]);
}

function addScene(scene = currentScene()) {
  scenes.push({ ...scene });
  currentIndex = scenes.length - 1;
  renderSceneList();
  drawScene(scene, 0);
  status("Scene added.");
}

function renderSceneList() {
  const list = $("scenes");
  list.innerHTML = "";

  scenes.forEach((scene, index) => {
    const item = document.createElement("div");
    item.className = "scene";

    const heading = document.createElement("b");
    heading.textContent = `Scene ${index + 1}`;

    const caption = document.createElement("p");
    caption.innerHTML = safe(scene.caption);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      scenes.splice(index, 1);
      currentIndex = Math.max(0, Math.min(currentIndex, scenes.length - 1));
      renderSceneList();
      drawScene(scenes[currentIndex] || currentScene(), 0);
      status("Scene removed.");
    });

    item.append(heading, caption, remove);
    item.addEventListener("click", event => {
      if (event.target === remove) return;
      currentIndex = index;
      drawScene(scene, 0);
    });
    list.appendChild(item);
  });
}

function drawRoundedRectangle(x, y, width, height, radius) {
  if (typeof context.roundRect === "function") context.roundRect(x, y, width, height, radius);
  else context.rect(x, y, width, height);
}

function drawScene(scene, time) {
  scene = scene || currentScene();

  const gradient = context.createLinearGradient(0, 0, 0, 960);
  const colors = scene.background === "dream" ? ["#6888bb", "#f2c5d2"]
    : scene.background === "classroom" ? ["#f6df9e", "#eeb8a6"]
      : scene.background === "home" ? ["#f5d6b2", "#d9b4a1"]
        : ["#91d9eb", "#e8f4c5"];
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(1, colors[1]);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 540, 960);

  if (scene.background === "park") {
    context.fillStyle = "#79bd75";
    context.fillRect(0, 680, 540, 280);
    [65, 455].forEach(xPosition => {
      context.fillStyle = "#805b3c";
      context.fillRect(xPosition, 410, 18, 300);
      context.fillStyle = "#4c9c66";
      context.beginPath();
      context.arc(xPosition + 8, 405, 75, 0, 7);
      context.fill();
    });
  }

  context.fillStyle = "#ffffffdf";
  context.beginPath();
  drawRoundedRectangle(28, 35, 484, 115, 20);
  context.fill();
  context.fillStyle = "#172f3c";
  context.textAlign = "center";
  context.font = "bold 29px Georgia";
  const caption = scene.caption.slice(0, 90);
  const words = caption.split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach(word => {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > 450 && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);
  const visibleLines = lines.slice(0, 3);
  const lineHeight = 34;
  const firstLineY = 102 - ((visibleLines.length - 1) * lineHeight) / 2;
  visibleLines.forEach((text, index) => context.fillText(text, 270, firstLineY + index * lineHeight));

  const bob = scene.action === "jump" ? Math.abs(Math.sin(time * 5)) * 48 : Math.sin(time * 2) * 6;
  const y = 590 - bob;

  if (scene.character === "lion") {
    context.fillStyle = "#d99a42";
    context.beginPath();
    context.arc(270, y - 40, 105, 0, 7);
    context.fill();
    context.fillStyle = "#f6d79d";
    context.beginPath();
    context.arc(270, y - 40, 65, 0, 7);
    context.fill();
    context.fillStyle = "#282323";
    context.beginPath();
    context.arc(248, y - 55, 7, 0, 7);
    context.arc(292, y - 55, 7, 0, 7);
    context.fill();
  } else {
    context.strokeStyle = "#4c5360";
    context.lineWidth = 22;
    context.lineCap = "round";
    const step = scene.action === "walk" ? Math.sin(time * 8) * 20 : 0;
    context.beginPath();
    context.moveTo(245, y + 85);
    context.lineTo(230 + step, y + 205);
    context.moveTo(295, y + 85);
    context.lineTo(310 - step, y + 205);
    context.stroke();

    context.fillStyle = scene.character === "girl" ? "#d66f9c" : scene.character === "teacher" ? "#4b83a8" : "#e7a34c";
    context.beginPath();
    drawRoundedRectangle(195, y - 10, 150, 150, 35);
    context.fill();

    context.strokeStyle = "#905b42";
    context.lineWidth = 18;
    context.beginPath();
    const arm = scene.action === "wave" ? Math.sin(time * 7) * 40 : 0;
    context.moveTo(205, y + 10);
    context.lineTo(150, y + 70);
    context.moveTo(335, y + 10);
    context.lineTo(390, y - 25 - arm);
    context.stroke();

    context.fillStyle = "#a96d4d";
    context.beginPath();
    context.arc(270, y - 90, 78, 0, 7);
    context.fill();
    context.fillStyle = "white";
    context.beginPath();
    context.arc(242, y - 103, 15, 0, 7);
    context.arc(298, y - 103, 15, 0, 7);
    context.fill();
    context.fillStyle = "#222";
    context.beginPath();
    context.arc(245, y - 102, 6, 0, 7);
    context.arc(301, y - 102, 6, 0, 7);
    context.fill();
    context.strokeStyle = "#633d32";
    context.lineWidth = 5;
    context.beginPath();
    context.arc(270, y - 65, 24, 0.2, 2.9);
    context.stroke();
  }

  context.fillStyle = "#172f3c";
  context.fillRect(50, 840, 440, 65);
  context.fillStyle = "#d8bd87";
  context.font = "bold 21px system-ui";
  context.fillText("LEARNFUN GAMES", 270, 881);
  context.textAlign = "start";
}

async function playPreview() {
  if (exporting) return;
  cancelAnimationFrame(animationFrame);
  previewRun++;
  const run = previewRun;

  if (!scenes.length) addScene();

  for (let index = 0; index < scenes.length; index++) {
    if (run !== previewRun) return;
    currentIndex = index;
    const scene = scenes[index];
    const start = performance.now();

    await new Promise(resolve => {
      function tick(now) {
        if (run !== previewRun) { resolve(); return; }
        const elapsed = (now - start) / 1000;
        drawScene(scene, elapsed);
        if (elapsed < scene.duration) animationFrame = requestAnimationFrame(tick);
        else resolve();
      }
      animationFrame = requestAnimationFrame(tick);
    });
  }

  status("Preview complete.");
}

function storyToScenes(text) {
  const sentences = text.match(/[^.!?]+[.!?]?/g) || [];
  return sentences.slice(0, 8).map((sentence, index) => {
    const lower = sentence.toLowerCase();
    const scene = lower.match(/dream|wish|hope/) ? ["dream", "think"]
      : lower.match(/plan|goal|write/) ? ["classroom", "study"]
        : lower.match(/study|learn|school|work/) ? ["classroom", "study"]
          : lower.match(/try|again|never|mistake/) ? ["park", "walk"]
            : lower.match(/achieve|success|win|become|graduate/) ? ["dream", "celebrate"]
              : ["park", "wave"];
    return { character: index % 2 ? "girl" : "child", background: scene[0], action: scene[1], caption: sentence.trim(), duration: 4 };
  });
}

$("add").addEventListener("click", () => addScene());
$("duration").addEventListener("input", () => $("secs").textContent = $("duration").value);
$("preview").addEventListener("click", playPreview);
$("clear").addEventListener("click", () => {
  previewRun++;
  cancelAnimationFrame(animationFrame);
  scenes = [];
  currentIndex = 0;
  renderSceneList();
  drawScene(currentScene(), 0);
  status("All scenes cleared.");
});

$("manualTab").addEventListener("click", () => {
  $("manual").hidden = false;
  $("story").hidden = true;
  $("manualTab").classList.add("active");
  $("storyTab").classList.remove("active");
});

$("storyTab").addEventListener("click", () => {
  $("manual").hidden = true;
  $("story").hidden = false;
  $("storyTab").classList.add("active");
  $("manualTab").classList.remove("active");
});

$("make").addEventListener("click", () => {
  const generated = storyToScenes($("storyText").value);
  if (!generated.length) { status("Write a story first."); return; }
  scenes = generated;
  currentIndex = 0;
  renderSceneList();
  playPreview();
  status(`${generated.length} scenes created.`);
});

$("export").addEventListener("click", async () => {
  if (exporting) return;
  if (!scenes.length) { status("Add scenes first."); return; }
  if (!canvas.captureStream || !window.MediaRecorder) { status("Video recording is not supported by this browser."); return; }

  previewRun++;
  cancelAnimationFrame(animationFrame);
  exporting = true;
  let stream = null;
  let recorder = null;
  try {
    stream = canvas.captureStream(30);
    const mime = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find(type => MediaRecorder.isTypeSupported(type)) || "video/webm";
    recorder = new MediaRecorder(stream, { mimeType: mime });
    const parts = [];

    const stopped = new Promise(resolve => {
      recorder.addEventListener("dataavailable", event => { if (event.data.size) parts.push(event.data); });
      recorder.addEventListener("stop", resolve, { once: true });
      recorder.addEventListener("error", event => {
        status(`Video export error: ${event.error?.message || "Recording failed."}`);
        resolve();
      }, { once: true });
    });

    recorder.start();
    status("Rendering cartoon...");
    for (const scene of scenes) {
      const start = performance.now();
      await new Promise(resolve => {
        function frame(now) {
          const elapsed = (now - start) / 1000;
          drawScene(scene, elapsed);
          if (elapsed < scene.duration) requestAnimationFrame(frame);
          else resolve();
        }
        requestAnimationFrame(frame);
      });
    }
    recorder.stop();
    await stopped;

    if (parts.length) {
      const url = URL.createObjectURL(new Blob(parts, { type: recorder.mimeType || "video/webm" }));
      const download = document.createElement("a");
      download.href = url;
      download.download = "learnfungames-cartoon.webm";
      document.body.appendChild(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      status("Video downloaded.");
    } else if (!$("status").textContent.startsWith("Video export error")) {
      status("No video was recorded.");
    }
  } catch (error) {
    if (recorder && recorder.state !== "inactive") recorder.stop();
    status(`Video export error: ${error.message}`);
  } finally {
    if (stream) stream.getTracks().forEach(track => track.stop());
    exporting = false;
  }
});

function previewAudioFile(input) {
  const file = input.files[0];
  if (!file) return;
  if (previewPlayer) {
    previewPlayer.pause();
    if (previewPlayer.src.startsWith("blob:")) URL.revokeObjectURL(previewPlayer.src);
    previewPlayer = null;
  }
  const url = URL.createObjectURL(file);
  previewPlayer = new Audio(url);
  previewPlayer.addEventListener("ended", () => {
    URL.revokeObjectURL(url);
  }, { once: true });
  previewPlayer.play().catch(() => status("The browser could not play this audio file."));
  status("Audio preview started. Audio is not included in export yet.");
}

$("voice").addEventListener("change", () => previewAudioFile($("voice")));
$("music").addEventListener("change", () => previewAudioFile($("music")));

$("save").addEventListener("click", async () => {
  const project = { title: "My cartoon", project_data: { scenes } };
  let localSaved = false;

  try {
    localStorage.setItem("learnfungames-cartoon-project", JSON.stringify(project));
    localSaved = true;
  } catch (error) {
    status(`Local save error: ${error.message}`);
  }

  const config = window.ELFG_CONFIG || {};
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    status(localSaved ? "Project saved locally in this browser." : "The project could not be saved locally.");
    return;
  }

  try {
    const response = await fetch(`${config.supabaseUrl}/rest/v1/cartoon_projects`, {
      method: "POST",
      headers: {
        apikey: config.supabaseAnonKey,
        Authorization: `Bearer ${config.supabaseAnonKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(project)
    });
    if (!response.ok) throw new Error(await response.text());
    status(localSaved ? "Project saved locally and to Supabase." : "Project saved to Supabase, but local saving failed.");
  } catch (error) {
    status(localSaved ? `Project saved locally. Supabase save error: ${error.message}` : `Project could not be saved. Supabase error: ${error.message}`);
  }
});

try {
  const saved = JSON.parse(localStorage.getItem("learnfungames-cartoon-project"));
  if (saved && Array.isArray(saved.project_data?.scenes) && saved.project_data.scenes.length) {
    scenes = saved.project_data.scenes;
    currentIndex = 0;
    renderSceneList();
    drawScene(scenes[0], 0);
    status("Saved local project restored.");
  } else {
    addScene({ character: "child", background: "park", action: "wave", caption: "Dream big. You can do it!", duration: 4 });
  }
} catch (error) {
  addScene({ character: "child", background: "park", action: "wave", caption: "Dream big. You can do it!", duration: 4 });
}
