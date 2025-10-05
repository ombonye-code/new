/* ===== Splash ===== */
const splash = document.getElementById('splash');
const dots = document.getElementById('loading-dots');
let dotCount = 0;
if (dots) {
  const dotInterval = setInterval(() => {
    dots.textContent = '.'.repeat(dotCount % 4);
    dotCount++;
  }, 450);

  setTimeout(() => {
    splash.style.display = 'none';
    clearInterval(dotInterval);
    // set last-login display
    const ll = document.getElementById('last-login');
    if (ll) ll.textContent = new Date().toLocaleString();
  }, 2000);
}

/* ===== Typewriter (home & hero) ===== */
const typeEl = document.getElementById('typewriter');
const typeText = "Subject: Frank Ombonye — Status: Active Developer";
let ti = 0;
function typeWriter(){
  if(!typeEl) return;
  if (ti < typeText.length) {
    typeEl.innerHTML += typeText.charAt(ti);
    ti++;
    setTimeout(typeWriter, 45);
  }
}
window.addEventListener('load', typeWriter);

/* ===== System feed auto append ===== */
const logs = [
  "[08:35] Patterson: Running diagnostics...",
  "[08:36] Rich DotCom: You know, I charge extra for this level of genius.",
  "[08:37] Database Alert: Unauthorized access attempt blocked.",
  "[08:38] Patterson: Nice try hacker, not today.",
  "[08:39] Case File Updated: Agent Ombonye tagged ACTIVE.",
  "[08:41] Sync: Projects refreshed."
];
let logIndex = 0;
setInterval(() => {
  const feed = document.getElementById('log-feed');
  if (feed && logIndex < logs.length) {
    const li = document.createElement('li');
    li.textContent = logs[logIndex++];
    feed.appendChild(li);
    feed.scrollTop = feed.scrollHeight;
  }
}, 3000);

/* ===== Case search pseudo ===== */
const searchInput = document.getElementById('case-search');
const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const q = (searchInput && searchInput.value) ? searchInput.value.trim().toLowerCase() : '';
    const feed = document.getElementById('log-feed');
    if (feed) {
      const li = document.createElement('li');
      if (!q) li.textContent = "[SYSTEM] Empty query — show recent cases.";
      else li.textContent = `[SEARCH] Query: "${q}" — Matches: Projects, Skillset, Agent Notes.`;
      feed.appendChild(li);
      feed.scrollTop = feed.scrollHeight;
    }
  });
}

/* ===== Modal for projects ===== */
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openModal(id){
  if(!modal || !modalBody) return;
  const templates = {
    portfolio: `<h2>Portfolio Website — Dossier</h2>
      <p>Tools: HTML, CSS, JavaScript — Description: Personal responsive portfolio featuring interactive UI and case-file layout.</p>
      <p>Notes: Live demo available on GitHub. Highlights: accessibility, responsive design, creative UX.</p>`,
    todo: `<h2>Todo App — Dossier</h2>
      <p>Tools: Vanilla JavaScript — Description: Lightweight todo app with local storage and responsive UI.</p>
      <p>Notes: Good quick project to show DOM manipulation and UI state handling.</p>`,
    api: `<h2>API Dashboard — Dossier</h2>
      <p>Tools: Fetch API, charts — Description: Dashboard that fetches live API data and visualizes it.</p>
      <p>Notes: Demonstrates API integration and data visualization skills.</p>`,
    experimental: `<h2>Taskit — Campus Hustle App</h2>
      <p>Tools: .NET MAUI (prototype), React (plan) — Description: Campus task marketplace for quick gigs.</p>
      <p>Notes: WIP — potential for mobile deployment.</p>`
  };
  modalBody.innerHTML = templates[id] || `<p>Unknown dossier.</p>`;
  modal.style.display = 'flex';
}

document.querySelectorAll('.open-modal,.ops-card').forEach(el=>{
  el.addEventListener('click', (e)=>{
    const id = el.getAttribute('data-id') || el.getAttribute('data-modal');
    if (id) openModal(id);
  });
});

if (modalClose) modalClose.addEventListener('click', ()=> modal.style.display='none');
window.addEventListener('click', (e)=> { if(e.target===modal) modal.style.display='none' });

/* ===== Modal helper for pages that created their own modal structure (projects.html) ===== */
if (!modal) {
  // fallback for project page modal elements
  const modalEl = document.getElementById('modal');
  const modalCloseEl = document.getElementById('modal-close');
  const bodyEl = document.getElementById('modal-body');
  if (modalEl && modalCloseEl && bodyEl) {
    modalCloseEl.addEventListener('click', ()=> modalEl.style.display='none');
    document.querySelectorAll('.open-modal').forEach(btn=>{
      btn.addEventListener('click', ()=> {
        const id = btn.getAttribute('data-id');
        bodyEl.innerHTML = `<h2>${id} — Dossier</h2><p>Auto-generated details...</p>`;
        modalEl.style.display='flex';
      });
    });
  }
}

/* ===== Modal close by ESC ===== */
document.addEventListener('keydown', (e)=> {
  if (e.key === 'Escape') {
    if (modal) modal.style.display='none';
    const term = document.getElementById('terminal');
    if (term) term.style.display = 'none';
  }
});

/* ===== Terminal Easter Egg ===== */
const terminal = document.getElementById('terminal');
const tInput = document.getElementById('terminal-input');
const tOutput = document.getElementById('terminal-output');

document.addEventListener('keydown', (e)=>{
  if (e.key === '`') {
    if (!terminal) return;
    terminal.style.display = terminal.style.display === 'block' ? 'none' : 'block';
    tInput && tInput.focus();
  }
});

if (tInput) {
  tInput.addEventListener('keydown', (e)=>{
    if (e.key === 'Enter') {
      const cmd = tInput.value.trim().toLowerCase();
      if (!cmd) { appendTerm(">"); tInput.value=""; return; }
      if (cmd === 'whoami') appendTerm("> Agent Ombonye — Clearance: TOP SECRET");
      else if (cmd === 'projects') appendTerm("> Portfolio | Todo App | API Dashboard | Taskit (WIP)");
      else if (cmd === 'help') appendTerm("> Commands: whoami, projects, help, clear, ping");
      else if (cmd === 'clear') { tOutput.innerHTML=''; }
      else if (cmd === 'ping') appendTerm("> pong");
      else appendTerm(`> Unknown command: ${cmd}`);
      tInput.value = '';
      tOutput.scrollTop = tOutput.scrollHeight;
    }
  });
}

function appendTerm(text){
  if (!tOutput) return;
  const div = document.createElement('div');
  div.textContent = text;
  tOutput.appendChild(div);
}

/* ===== Secure Channel (contact simulation) ===== */
const form = document.getElementById('secure-form');
if (form) {
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const alias = document.getElementById('alias').value || 'Unknown';
    const subj = document.getElementById('subject').value || '(no subject)';
    const msg = document.getElementById('message').value || '(empty)';
    const resp = document.getElementById('secure-response');
    // simulated encryption step
    resp.innerHTML = `<strong>Encrypted packet sent</strong><br> Alias: ${alias} — Subject: ${subj} — Message size: ${msg.length} bytes`;
    form.reset();
  });
}

/* ===== small helpers ===== */
/* smooth scroll to anchors on pages */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior:'smooth'});
  });
});
