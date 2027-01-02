const $ = id => document.getElementById(id);
const phone = matchMedia("(max-width: 760px)");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const desk = $("desk"), win = $("window"), paper = $("paper"), ghost = $("ghost");
const TILTS = ["-2deg", "1.5deg", "1deg", "-1.5deg"];
let open = null; // the section showing in the window

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// ---------- Desk ----------
desk.innerHTML = SECTIONS.map((s, i) => `
    <a class="sticky" id="sticky-${s.id}" href="#${s.id}" data-color="${s.color}" style="--tilt:${TILTS[i % 4]}" draggable="false">
        <h2>${esc(s.name)}</h2>
        ${(s.preview || s.notes.slice(0, 4).map(n => n.title)).map(t => `<p>${esc(t)}</p>`).join("")}
    </a>`).join("") + `
    <div class="sticky" data-color="green" style="--tilt:${TILTS[SECTIONS.length % 4]}">
        <textarea id="scratch" aria-label="Your own sticky note" placeholder="Write something" spellcheck="false"></textarea>
    </div>`;

// The blank note is saved in the visitor's own browser, nowhere else
try { $("scratch").value = localStorage.getItem("memo-scratch") || ""; } catch {}
$("scratch").addEventListener("input", e => { try { localStorage.setItem("memo-scratch", e.target.value); } catch {} });

// Drag the stickies around with a mouse
let top_ = 1;
desk.querySelectorAll(".sticky").forEach(el => {
    let x = 0, y = 0, from = null, dragged = false;
    el.addEventListener("pointerdown", e => {
        dragged = false;
        if (e.pointerType !== "mouse" || e.button || e.target.matches("textarea")) return;
        from = { x: e.clientX - x, y: e.clientY - y, sx: e.clientX, sy: e.clientY };
    });
    addEventListener("pointermove", e => {
        if (!from) return;
        if (!dragged && Math.hypot(e.clientX - from.sx, e.clientY - from.sy) < 5) return;
        dragged = true;
        el.classList.add("held");
        el.style.zIndex = top_ + 1;
        // Keep the pointer on screen, so a note can't be lost off the edge
        x = Math.max(0, Math.min(innerWidth, e.clientX)) - from.x;
        y = Math.max(0, Math.min(innerHeight, e.clientY)) - from.y;
        el.style.translate = `${x}px ${y}px`;
    });
    const drop = () => { if (from && dragged) top_++; from = null; el.classList.remove("held"); };
    addEventListener("pointerup", drop);
    addEventListener("pointercancel", drop);
    el.addEventListener("click", e => { if (dragged) e.preventDefault(); dragged = false; });
});

// ---------- Status bar ----------
function tick() {
    const d = new Date();
    $("clock").textContent = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + "\u2002" +
        d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).replace(",", "");
    setTimeout(tick, 60000 - d % 60000);
}
tick();
// The real battery level, in browsers that share it
navigator.getBattery?.().then(b => {
    const set = () => { $("charge").style.width = Math.max(8, b.level * 100) + "%"; };
    set();
    b.addEventListener("levelchange", set);
}).catch(() => {});

// ---------- Opening and closing ----------
// The sticky itself becomes the window: a sheet grows from one to the other while the page
// fades in on top of it, cut to the same shape. Changing your mind halfway plays it backwards.
const EASE = "cubic-bezier(.32, .72, 0, 1)";
let flying = [], flyingTo = null;

function settle() {
    flying.forEach(a => a.cancel());
    flying = [];
    ghost.hidden = true;
    win.classList.remove("flying");
    if (!open) {
        win.hidden = $("home").hidden = true;
        desk.querySelectorAll(".lifted").forEach(el => el.classList.remove("lifted"));
    }
}

function fly(section, opening) {
    if (flying.length && flyingTo === section) return flying.forEach(a => a.reverse());
    if (flying.length) settle();
    if (opening) win.hidden = $("home").hidden = false;
    const el = $("sticky-" + section.id);
    desk.querySelectorAll(".lifted").forEach(x => x.classList.remove("lifted"));
    el.classList.add("lifted");
    if (still.matches) return settle();

    const r = el.getBoundingClientRect(), b = paper.getBoundingClientRect(), style = getComputedStyle(el);
    const w = el.offsetWidth, h = el.offsetHeight; // the note's own size, without its tilt
    const x = r.x + r.width / 2 - w / 2, y = r.y + r.height / 2 - h / 2;
    ghost.innerHTML = `<div style="width:${w}px">${el.innerHTML}</div>`;
    ghost.hidden = false;
    win.classList.add("flying");
    flyingTo = section;

    const play = (node, small, big, options = {}) => {
        const a = node.animate(opening ? [small, big] : [big, small],
            { duration: opening ? 620 : 520, easing: EASE, fill: "both", ...options });
        flying.push(a);
        return a;
    };
    const pageStyle = getComputedStyle(paper);
    const main = play(ghost,
        { transform: `translate(${x}px, ${y}px) rotate(${style.getPropertyValue("--tilt")})`, width: w + "px", height: h + "px",
          borderRadius: "2px", backgroundColor: style.backgroundColor, boxShadow: style.boxShadow },
        { transform: `translate(${b.x}px, ${b.y}px) rotate(0deg)`, width: b.width + "px", height: b.height + "px",
          borderRadius: pageStyle.borderRadius, backgroundColor: pageStyle.backgroundColor, boxShadow: pageStyle.boxShadow });
    play(paper,
        { transform: `translate(${x - b.x}px, ${y - b.y}px)`, clipPath: `inset(0px ${b.width - w}px ${b.height - h}px 0px round 2px)` },
        { transform: "translate(0px, 0px)", clipPath: `inset(0px 0px 0px 0px round ${pageStyle.borderTopLeftRadius})` });
    play(paper, { opacity: 0 }, { opacity: 1 }, opening ? { duration: 260, delay: 90, easing: "ease-out" } : { duration: 240, easing: "ease-in-out" });
    play(ghost.firstChild, { opacity: 1 }, { opacity: 0 }, opening ? { duration: 160, easing: "linear" } : { duration: 240, delay: 160, easing: "linear" });
    [...$("tabs").children].forEach((t, i) => play(t,
        { opacity: 0, transform: phone.matches ? "translateY(24px)" : "translateX(-40px)" }, { opacity: 1, transform: "none" },
        opening ? { duration: 420, delay: 180 + i * 35 } : { duration: 160 }));
    main.onfinish = settle;
}

// ---------- What's in the window ----------
$("tabs").innerHTML = SECTIONS.map(s => `<a href="#${s.id}" data-color="${s.color}">${esc(s.name)}</a>`).join("");

const CHEVRON = `<svg viewBox="0 0 12 12"><path d="m2 4 4 4 4-4"/></svg>`;
const bullets = items => `<ul>${items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
const fold = (title, body) => `<details open><summary>${esc(title)}${CHEVRON}</summary>${body}</details>`;
const noteHTML = n => `
    ${n.date ? `<div class="stamp">${esc(n.date)}</div>` : ""}
    <h1>${esc(n.title)}</h1>
    ${(n.text || []).map(t => `<p>${esc(t)}</p>`).join("")}
    ${(n.roles || []).map(r => fold(r.title, (n.roles.length > 1 ? `<p class="when">${esc(r.dates)}</p>` : "") + bullets(r.tools))).join("")}
    ${n.made ? fold("Made with", bullets(n.made)) : ""}
    ${n.links ? `<div class="links">${n.links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</div>` : ""}`;

// Everything in a note that search can find
const lines = n => [...(n.text || []), ...(n.roles || []).flatMap(r => [r.title, ...r.tools]), ...(n.made || [])];
const query = () => $("search").value.trim().toLowerCase();
function lit(text, q) {
    const at = q ? text.toLowerCase().indexOf(q) : -1;
    return at < 0 ? esc(text) : esc(text.slice(0, at)) + `<mark>${esc(text.slice(at, at + q.length))}</mark>` + esc(text.slice(at + q.length));
}
const cell = (s, n, q) => `<a href="#${s.id}/${n.id}"><b>${lit(n.title, q)}</b><span>${n.date ? `<i>${esc(n.date.split(" - ").pop())}</i>` : ""}${
    lit((q && lines(n).find(t => t.toLowerCase().includes(q))) || lines(n)[0], q)}</span></a>`;
const group = (name, cells) => (name ? `<h2 class="group">${esc(name)}</h2>` : "") + `<div class="cells">${cells.join("")}</div>`;

function renderList() {
    const q = query();
    $("clear").hidden = !$("search").value;
    if (q) { // search looks through every section
        let found = 0;
        const html = SECTIONS.map(s => {
            const hits = s.notes.filter(n => [n.title, ...lines(n)].some(t => t.toLowerCase().includes(q)));
            found += hits.length;
            return hits.length ? group(s.name, hits.map(n => cell(s, n, q))) : "";
        }).join("");
        $("large").textContent = "Search";
        $("count").textContent = `${found} found`;
        $("list").innerHTML = html || `<p class="none"><b>No Results</b>Check the spelling or try another word.</p>`;
    } else {
        const names = [...new Set(open.notes.map(n => n.group))];
        $("large").textContent = open.name;
        $("count").textContent = `${open.notes.length} ${open.notes.length === 1 ? "Note" : "Notes"}`;
        $("list").innerHTML = names.map(g => group(open.pinned ? "Pinned" : g, open.notes.filter(n => n.group === g).map(n => cell(open, n)))).join("");
    }
    markCurrent();
}
const rows = () => [...$("list").querySelectorAll("a")];
let shown = null; // the note on the page, as "experience/nokia"
const current = (el, on) => on ? el.setAttribute("aria-current", "true") : el.removeAttribute("aria-current");
function markCurrent() { rows().forEach(a => current(a, a.hash === "#" + shown)); }

const fadeIn = el => still.matches || el.animate({ opacity: [0, 1] }, { duration: 220, easing: "ease-out" });

// The address says what's open: #experience, or #experience/nokia
function show() {
    const [sid, nid] = location.hash.slice(1).split("/");
    const section = SECTIONS.find(s => s.id === sid) || null;
    const was = open;
    open = section;
    desk.classList.toggle("away", !!section);
    desk.inert = !!section;
    if (!section) {
        document.title = "Ashley's notes";
        if (was) {
            fly(was, false);
            (composing ? $("scratch") : $("sticky-" + was.id)).focus({ preventScroll: true });
            composing = false;
        }
        return;
    }
    const picked = section.notes.find(n => n.id === nid);
    const note = picked || section.notes[0];
    const view = picked || section.notes.length === 1 ? "note" : "list";
    const moved = was && was !== section;
    if (!was) $("search").value = "";

    // Opening, or changing section: no sideways slide, that's only for list <-> note
    win.classList.toggle("snap", !was || (moved && !query()));
    win.dataset.color = section.color;
    win.dataset.view = view;
    document.title = `${view === "note" ? note.title : section.name} | Ashley's notes`;
    [...$("tabs").children].forEach((a, i) => current(a, SECTIONS[i] === section));

    // On a phone, the note stays put while it slides away
    const id = `${section.id}/${note.id}`;
    if (shown !== id && !(phone.matches && view === "list" && !moved && was)) {
        shown = id;
        $("note").innerHTML = noteHTML(note);
        $("note").scrollTop = 0;
        if (was && (!phone.matches || moved)) fadeIn($("note"));
    }
    if (was !== section) {
        renderList();
        if (!query()) $("scroll").scrollTop = 0;
        if (moved && !query()) fadeIn($("scroll"));
    } else markCurrent();
    $("back").setAttribute("aria-label", view === "note" && section.notes.length > 1 ? `Back to ${section.name}` : "Back to the desk");
    titleBar();
    if (!was) {
        fly(section, true);
        win.focus({ preventScroll: true });
    }
}

// The title in the phone's top bar, once the big one has scrolled away
function titleBar() {
    if (!open) return;
    const onNote = win.dataset.view === "note";
    const on = (onNote ? $("note") : $("scroll")).scrollTop > (onNote ? 60 : 38);
    if (on) $("inline").innerHTML = `<span>${esc((onNote ? $("note").querySelector("h1") : $("large")).textContent)}</span>`;
    $("inline").classList.toggle("on", on);
}
$("note").addEventListener("scroll", titleBar, { passive: true });
$("scroll").addEventListener("scroll", titleBar, { passive: true });

// ---------- Buttons ----------
const go = hash => { location.hash = hash; };
const close = () => go("");
let composing = false;
$("close").onclick = $("minimize").onclick = $("home").onclick = close;
$("back").onclick = () => win.dataset.view === "note" && open.notes.length > 1 ? go(open.id) : close();
$("expand").onclick = () => {
    win.classList.add("sizing");
    win.classList.toggle("full");
    setTimeout(() => win.classList.remove("sizing"), 550);
};
// The pencil goes to the blank sticky, ready to type
document.querySelectorAll(".compose").forEach(b => { b.onclick = () => { composing = true; close(); }; });

let toastTimer;
function toast(text) {
    $("toast").textContent = text;
    $("toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("on"), 1800);
}
$("share").onclick = async () => {
    const url = location.href.split("#")[0] + "#" + shown;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) return navigator.share({ title: document.title, url }).catch(() => {});
    try { await navigator.clipboard.writeText(url); toast("Link Copied"); } catch { toast("Couldn't copy the link"); }
};

$("search").addEventListener("input", () => { renderList(); $("scroll").scrollTop = 0; titleBar(); });
$("clear").onclick = () => { $("search").value = ""; renderList(); $("search").focus(); };

addEventListener("keydown", e => {
    if (!open) return;
    if (e.key === "Escape") {
        if (e.target === $("search") && $("search").value) return $("clear").onclick();
        return close();
    }
    if (phone.matches || (e.key !== "ArrowDown" && e.key !== "ArrowUp") || $("note").contains(e.target)) return;
    const all = rows(), at = all.findIndex(a => a.hasAttribute("aria-current"));
    const next = all[at + (e.key === "ArrowDown" ? 1 : -1)];
    if (next) {
        e.preventDefault();
        if (e.target !== $("search")) next.focus();
        next.scrollIntoView({ block: "nearest" });
        go(next.hash.slice(1));
    }
});
phone.addEventListener("change", () => { win.classList.add("snap"); if (open) show(); });
addEventListener("hashchange", show);
show();

// Draw the window once, unseen, so the first opening is as smooth as the rest
addEventListener("load", () => document.fonts.ready.then(() => {
    if (open) return;
    win.classList.add("warm");
    win.hidden = false;
    setTimeout(() => { win.classList.remove("warm"); if (!open) win.hidden = true; }, 200);
}));
