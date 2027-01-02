// Shared by index.html and arcade.html: helpers, pixel icons, day/night toggle, GitHub data, arcade demos.

const GH_USER = "AshleyKimm";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);

/* ---------- Pixel icons: each letter is one pixel, "." is empty ---------- */
function px(rows, colors, scale = 3) {
    let rects = "";
    rows.forEach((row, y) => [...row].forEach((ch, x) => {
        if (colors[ch]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[ch]}"/>`;
    }));
    const w = rows[0].length, h = rows.length;
    return `<svg class="px" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
const STAR_ROWS = ["....o....", "...oyo...", "oooyyyooo", "oyyyyyyyo", ".oyyyyyo.", "..oyyyo..", ".oyyoyyo.", ".oyo.oyo.", ".oo...oo."];
const ICONS = {
    star: px(STAR_ROWS, { o: "#7a4a12", y: "#ffd23f" }, 2),
    bigStar: px(STAR_ROWS, { o: "#7a4a12", y: "#ffd23f" }, 3),
    heart: px([".oo.oo.", "owrorro", "orrrrro", ".orrro.", "..oro..", "...o..."],
        { o: "#5b1a1a", r: "#e5484d", w: "#ffffff" }, 3),
    chest: px([".ooooooo.", "obbbbbbbo", "obbbbbbbo", "ooooyoooo", "obbbybbbo", "obbbbbbbo", "ooooooooo"],
        { o: "#5b3417", b: "#b86b2e", y: "#ffd23f" }, 3),
    sprout: px(["ll...ll", "lgl.lgl", ".lgggl.", "...g...", "...g...", ".ddddd.", "ddddddd"],
        { l: "#7cc243", g: "#3f7f25", d: "#8b5a2b" }, 5),
    play: px(["c....", "cc...", "ccc..", "cccc.", "ccc..", "cc...", "c...."], { c: "currentColor" }, 3),
    bigPlay: px([".ooooooooo.", "ogggggggggo", "ogggwgggggo", "ogggwwggggo", "ogggwwwgggo", "ogggwwwwggo",
                 "ogggwwwgggo", "ogggwwggggo", "ogggwgggggo", "ogggggggggo", ".ooooooooo."],
        { o: "#4a2a12", g: "#5aa83a", w: "#fff5d6" }, 6),
    pin: px([".rrr.", "rwrrr", "rrrrr", ".rrr.", "..g..", "..g..", "..g.."],
        { r: "#e5484d", w: "#ffb3b3", g: "#6b6b6b" }, 3),
    arrow: px(["..cccc", "....cc", "...c.c", "..c..c", ".c....", "c....."], { c: "currentColor" }, 3),
    fullscreen: px(["ccc.ccc", "c.....c", "c.....c", ".......", "c.....c", "c.....c", "ccc.ccc"], { c: "currentColor" }, 3),
    sun: px(["....y....", ".y.....y.", "...yyy...", "..yyyyy..", "y.yyyyy.y", "..yyyyy..", "...yyy...", ".y.....y.", "....y...."],
        { y: "#ffd23f" }, 3),
    // "Let's connect!" slots
    github: px(["....oooo....", "..oooooooo..", ".oowoooowoo.", ".oowwwwwwoo.", "oowwwwwwwwoo", "oowwwwwwwwoo", "oowwwwwwwwoo",
                "ooowwwwwwooo", "owooowwooooo", ".owwowwoooo.", "..ooowwooo..", "....oooo...."],
        { o: "#24292f", w: "#ffffff" }, 4),
    linkedin: px([".bbbbbbbbbb.", "bbbbbbbbbbbb", "bbwwbbbbbbbb", "bbwwbbbbbbbb", "bbbbbbbbbbbb", "bbwwbwwwwbbb",
                  "bbwwbwwbwwbb", "bbwwbwwbwwbb", "bbwwbwwbwwbb", "bbwwbwwbwwbb", "bbwwbwwbwwbb", ".bbbbbbbbbb."],
        { b: "#0a66c2", w: "#ffffff" }, 4),
    mail: px(["oooooooooooo", "oowwwwwwwwoo", "owowwwwwwowo", "owwowwwwowwo", "owwwowwowwwo", "owwwwoowwwwo",
              "owwwwwwwwwwo", "owwwwwwwwwwo", "oooooooooooo"],
        { o: "#4a2a12", w: "#fff5d6" }, 4),
    // Inventory slots
    house: px([".....oo.....", "....orro....", "...orrrro...", "..orrrrrro..", ".orrrrrrrro.", "oooooooooooo",
               ".owwwwwwwwo.", ".owbbwwddwo.", ".owbbwwddwo.", ".owwwwwddwo.", ".oooooooooo."],
        { o: "#4a2a12", r: "#c8453f", w: "#f3d9a4", b: "#6ec6f0", d: "#8a5424" }, 4),
    briefcase: px(["....oooo....", "...o....o...", "oooooooooooo", "obbbbbbbbbbo", "obbbbbbbbbbo", "ooooooyyoooo",
                   "obbbbbyybbbo", "obbbbbbbbbbo", "obbbbbbbbbbo", "oooooooooooo"],
        { o: "#4a2a12", b: "#9c5f27", y: "#ffd23f" }, 4),
    chestBig: px(["..oooooooo..", ".obbbbbbbbo.", "obbbbbbbbbbo", "oggggggggggo", "oooooyyooooo", "obbbbyybbbbo",
                  "obbbbbbbbbbo", "oggggggggggo", "obbbbbbbbbbo", "oooooooooooo"],
        { o: "#4a2a12", b: "#b86b2e", g: "#d9a441", y: "#ffd23f" }, 4),
    joystick: px(["....rrrr....", "...rwrrrr...", "...rrrrrr...", "....rrrr....", ".....oo.....", ".....oo.....",
                  ".oooooooooo.", "oggggggggggo", "ogyggggbgggo", "oggggggggggo", "oooooooooooo"],
        { r: "#e5484d", w: "#ffb3b3", o: "#4a2a12", g: "#4b4b6e", y: "#ffd23f", b: "#5aa83a" }, 4),
    moon: px(["...mmmm..", "..mmm....", ".mmm.....", ".mmm.....", ".mmm.....", ".mmmm....", "..mmmmmm.", "...mmmm.."],
        { m: "#f4ecc2" }, 3)
};
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = ICONS[el.dataset.icon] || ""; });

/* ---------- Day / night ---------- */
const root = document.documentElement;
function paintThemeBtn() {
    const night = root.dataset.theme === "dark";
    $("theme").innerHTML = night ? ICONS.sun : ICONS.moon;
    $("theme").setAttribute("aria-label", night ? "Switch to day" : "Switch to night");
}
$("theme").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paintThemeBtn();
});
paintThemeBtn();


/* ---------- GitHub data (cached for 10 min to stay under GitHub's rate limit) ---------- */
const HIDDEN = new Set([`${GH_USER}.github.io`, GH_USER].map(n => n.toLowerCase()));
// pinned.json is kept up to date by .github/workflows/sync-pinned.yml.
// Read from raw.githubusercontent so it works without waiting for a Pages rebuild.
const PINNED_URL = `https://raw.githubusercontent.com/${GH_USER}/${GH_USER.toLowerCase()}.github.io/main/pinned.json`;

async function getJSON(url) {
    const key = "gh:" + url;
    try {
        const c = JSON.parse(sessionStorage.getItem(key));
        if (c && Date.now() - c.t < 10 * 60 * 1000) return c.d;
    } catch (e) {}
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
    return d;
}

// data/github.json is a daily snapshot of the profile and project list, saved by the same workflow.
// Loading it avoids GitHub's limit of 60 API requests an hour per network (e.g. shared Wi-Fi).
const DATA_URL = `https://raw.githubusercontent.com/${GH_USER}/${GH_USER.toLowerCase()}.github.io/main/data/github.json`;

async function loadGitHub() {
    const [saved, pinned] = await Promise.all([
        getJSON(DATA_URL).catch(() => null),
        getJSON(PINNED_URL).catch(() => []) // no pins is fine; just skip them
    ]);
    let user, repos;
    if (saved && saved.user && Array.isArray(saved.repos)) {
        ({ user, repos } = saved);
    } else { // no snapshot yet: ask GitHub's API directly
        [user, repos] = await Promise.all([
            getJSON(`https://api.github.com/users/${GH_USER}`),
            getJSON(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`)
        ]);
    }
    return {
        user,
        repos: repos.filter(r => !r.fork && !r.archived && !HIDDEN.has(r.name.toLowerCase())),
        pinned: Array.isArray(pinned) ? orderPins(pinned) : []
    };
}

// Pins shown right after another one, on both Projects and Arcade, whatever their order on GitHub
const PIN_AFTER = { "chicken-adventure": "minesweeper-qt" };
function orderPins(pins) {
    const list = pins.map(n => String(n).toLowerCase());
    Object.entries(PIN_AFTER).forEach(([name, target]) => {
        if (!list.includes(name) || !list.includes(target)) return;
        list.splice(list.indexOf(name), 1);
        list.splice(list.indexOf(target) + 1, 0, name);
    });
    return list;
}

// Position in the pinned list, or Infinity if not pinned
const rankIn = (pinned, name) => { const i = pinned.indexOf(String(name).toLowerCase()); return i === -1 ? Infinity : i; };

/* ---------- Arcade demos ---------- */
// Only allow web links or paths inside this site
const safeUrl = u => /^https?:\/\//i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : "#";

// A project is playable automatically if its repo publishes a GitHub Pages site.
function pagesUrl(r) {
    if (!r.has_pages) return null;
    if (r.homepage && /^https:\/\//i.test(r.homepage)) return r.homepage;
    return `https://${GH_USER.toLowerCase()}.github.io/${r.name}/`;
}

// Every demo: GitHub Pages projects, plus anything listed in arcade.js.
// An arcade.js entry with the same repo as a Pages project changes how that demo looks;
// further entries for the same repo are added as extra demos.
function buildDemos(repos = [], pinned = []) {
    const extras = (Array.isArray(window.ARCADE) ? window.ARCADE : []).filter(d => d && typeof d === "object");
    const byRepo = new Map(repos.map(r => [r.name.toLowerCase(), r]));
    const demos = [];
    repos.forEach(r => {
        const url = pagesUrl(r);
        if (url) demos.push({ repo: r.name, title: r.name, url, description: r.description || "", order: Infinity });
    });
    const merged = new Set();
    extras.forEach((x, i) => {
        const key = String(x.repo || "").toLowerCase();
        const auto = key && !merged.has(key) ? demos.find(d => d.order === Infinity && d.repo.toLowerCase() === key) : null;
        if (auto) {
            merged.add(key);
            Object.assign(auto, Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined && v !== "")), { order: i });
        } else if (x.url) {
            demos.push({ title: x.repo, ...x, order: i });
        }
    });
    const pushed = d => { const r = byRepo.get(String(d.repo || "").toLowerCase()); return r ? new Date(r.pushed_at) : 0; };
    demos.sort((a, b) =>
        (rankIn(pinned, a.repo || "") - rankIn(pinned, b.repo || "") || 0) ||   // pinned projects first
        (a.order - b.order || 0) ||                                             // then arcade.js order
        pushed(b) - pushed(a));                                                 // then recently updated
    // "after" in arcade.js: move a demo to just below another one (if that one is in the arcade)
    demos.filter(d => d.after).forEach(d => {
        const target = String(d.after).toLowerCase();
        const isTarget = x => x !== d && String(x.repo || "").toLowerCase() === target;
        if (!demos.some(isTarget)) return;       // nothing to sit under (or only itself)
        demos.splice(demos.indexOf(d), 1);
        // below the last demo of that repo, so a second widget of the same project follows the first
        const at = demos.map(isTarget).lastIndexOf(true);
        demos.splice(at === -1 ? demos.length : at + 1, 0, d);
    });
    // Unique ids (demo-minesweeper-qt, ...) used by "Play demo" to scroll to the right game
    const seen = {};
    demos.forEach(d => {
        const base = "demo-" + (String(d.repo || d.title || "demo").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "demo");
        seen[base] = (seen[base] || 0) + 1;
        d.id = seen[base] > 1 ? `${base}-${seen[base]}` : base;
    });
    return demos;
}
const demoForRepo = (demos, name) => demos.find(d => String(d.repo || "").toLowerCase() === name.toLowerCase());

/* ---------- Clean URLs: ashleykimm.github.io/arcade, no "#" ---------- */
// GitHub Pages serves arcade.html at /arcade (and so on). Files opened straight from disk need the .html names.
const LOCAL = location.protocol === "file:";
const PAGES = {
    home: LOCAL ? "index.html" : "./",
    experience: LOCAL ? "experience.html" : "experience",
    projects: LOCAL ? "projects.html" : "projects",
    arcade: LOCAL ? "arcade.html" : "arcade"
};
document.querySelectorAll("a[data-page]").forEach(a => { a.href = PAGES[a.dataset.page]; });

// Links with data-target scroll to that part of the page without adding "#..." to the address.
// If the target is on another page, remember it and scroll there once that page loads.
document.addEventListener("click", e => {
    const a = e.target.closest("a[data-target]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    const el = document.getElementById(a.dataset.target);
    if (el) {
        e.preventDefault();
        el.scrollIntoView();
    } else {
        try { sessionStorage.setItem("jump", a.dataset.target); } catch (err) {}
    }
});

// Call after the page's content exists. Also handles old links that still have "#..." in them.
function jumpToPending() {
    let id = null;
    try { id = sessionStorage.getItem("jump"); } catch (e) {}
    if (!id && location.hash) id = decodeURIComponent(location.hash.slice(1));
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    try { sessionStorage.removeItem("jump"); } catch (e) {}
    el.scrollIntoView();
}

/* ---------- Night sky: stars that twinkle on their own, and the odd shooting star ---------- */
(() => {
    const sky = document.querySelector(".stars");
    if (!sky) return;
    const count = Math.round(Math.min(70, Math.max(25, innerWidth / 22)));
    let stars = "";
    for (let i = 0; i < count; i++) {
        const big = Math.random() < 0.18;
        stars += `<i class="star${big ? " big" : ""}" style="left:${(Math.random() * 100).toFixed(2)}%;` +
            `top:${(Math.random() * 82).toFixed(2)}%;--dur:${(2 + Math.random() * 4).toFixed(2)}s;` +
            `--delay:-${(Math.random() * 6).toFixed(2)}s"></i>`;
    }
    sky.innerHTML = stars;
    // On the home page the sky is taller than the screen; shooting stars go in the part seen from the ground
    let zone = sky;
    if (document.querySelector(".home-scene")) {
        zone = document.createElement("div");
        zone.className = "shoot-zone";
        sky.appendChild(zone);
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function shootingStar() {
        // Only at night, and not while the tab is in the background
        if (root.dataset.theme === "dark" && !document.hidden) {
            const s = document.createElement("i");
            s.className = "shooting";
            const tilt = 15 + Math.random() * 25;               // degrees below horizontal
            const toRight = Math.random() < 0.5;
            const dist = 250 + Math.random() * 250;
            const dy = Math.round(dist * Math.tan(tilt * Math.PI / 180));
            s.style.cssText = `left:${(toRight ? 5 : 30) + Math.random() * 60}%;top:${Math.random() * 22}%;` +
                `--a:${toRight ? tilt : 180 - tilt}deg;--dx:${toRight ? dist : -dist}px;--dy:${dy}px`;
            s.addEventListener("animationend", () => s.remove());
            zone.appendChild(s);
        }
        setTimeout(shootingStar, 4000 + Math.random() * 8000);  // every 4-12 seconds
    }
    setTimeout(shootingStar, 1500 + Math.random() * 2500);
})();

/* ---------- Day sky: a bird (or a few) flies across now and then ---------- */
(() => {
    const hero = document.querySelector(".hero");
    if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const flock = document.createElement("div");
    flock.className = "birds";
    flock.setAttribute("aria-hidden", "true");
    // In front of the sun/moon, behind the clouds and the sign
    (hero.querySelector(".orb") || hero.querySelector(".stars") || hero.firstChild).after(flock);

    function birds() {
        // Only during the day, and not while the tab is in the background
        if (root.dataset.theme !== "dark" && !document.hidden) {
            const toLeft = Math.random() < 0.5;
            const top = 4 + Math.random() * 10;                     // % down the sky: the open sky above the sign
            const dur = 13 + Math.random() * 8;                     // seconds to cross
            const n = 1 + Math.floor(Math.random() * 3);            // 1-3 birds
            for (let i = 0; i < n; i++) {
                const b = document.createElement("i");
                b.className = "bird" + (toLeft ? " to-left" : "");
                b.style.cssText = `top:calc(${top}% + ${i % 2 ? -10 : i * 8}px);--dur:${(dur + i * 0.4).toFixed(1)}s;` +
                    `animation-delay:${(i * 0.5).toFixed(1)}s;--flap:-${(Math.random() * 0.36).toFixed(2)}s`;
                b.innerHTML = "<i></i>";
                b.addEventListener("animationend", e => { if (e.target === b) b.remove(); });
                flock.appendChild(b);
            }
        }
        setTimeout(birds, 8000 + Math.random() * 10000);         // every 8-18 seconds
    }
    setTimeout(birds, 2000 + Math.random() * 3000);
})();

/* ---------- Falling snow (drawn and animated in style.css) ---------- */
(() => {
    const clouds = document.querySelectorAll(".hero .cloud");
    if (SEASON !== "winter" || !clouds.length) return;   // set in season.js
    const snow = document.createElement("div");
    snow.className = "snow";
    snow.setAttribute("aria-hidden", "true");
    snow.innerHTML = "<i></i><i></i><i></i>";
    // In front of the sky and clouds; behind Ashley, her speech bubble, the signs and the ground
    clouds[clouds.length - 1].after(snow);
})();

/* ---------- Bottom HUD: "Let's connect!" socials + the inventory hotbar (site navigation) ---------- */
const REDUCE_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SLOTS = [
    { page: "home", label: "Home", icon: ICONS.house },
    { page: "experience", label: "Experience", icon: ICONS.briefcase },
    { page: "projects", label: "Projects", icon: ICONS.chestBig },
    { page: "arcade", label: "Arcade", icon: ICONS.joystick }
];
const SOCIALS = [
    { label: "GitHub", href: "https://github.com/AshleyKimm", icon: ICONS.github },
    { label: "LinkedIn", href: "https://linkedin.com/in/ashkimm", icon: ICONS.linkedin },
    { label: "Email", href: "mailto:a238kim@uwaterloo.ca", icon: ICONS.mail }
];

// Going from Home to another page: the camera keeps heading down. The home scene slides up until
// only the ground is left at the top, then the next page opens with its own ground in that spot
// and its panels rise into view.
// Browsers with cross-page View Transitions (Chrome, Edge, Safari 18.2+) animate both pages together
// with no gap in between (see style.css); other browsers get a slide-out here and a rise-in there.
const PAGE_TRANSITIONS = typeof CSSViewTransitionRule !== "undefined";
function goTo(page) {
    const scene = document.querySelector(".home-scene");
    const ground = scene && scene.querySelector(".ground");
    if (!scene || page === "home" || REDUCE_MOTION || !ground) { location.href = PAGES[page]; return; }
    if (scene.classList.contains("leaving")) return;
    // Where the ground is now; the next page lines its own ground up with this
    const groundY = Math.round(ground.getBoundingClientRect().top);
    try { sessionStorage.setItem("enter", "down"); sessionStorage.setItem("groundY", String(groundY)); } catch (e) {}
    if (PAGE_TRANSITIONS) { location.href = PAGES[page]; return; }
    // Other browsers: slide the home scene up until its ground reaches the top, then go
    const lift = Math.max(0, groundY);
    scene.classList.add("leaving");
    scene.style.transform = `translateY(${-lift}px)`;
    let gone = false;
    const leave = () => { if (!gone) { gone = true; location.href = PAGES[page]; } };
    scene.addEventListener("transitionend", e => { if (e.target === scene) leave(); });
    setTimeout(leave, 1200);  // in case the transition event doesn't fire
}

(() => {
    const here = document.body.dataset.page;
    const hud = document.createElement("div");
    hud.className = "hud";
    // One inventory bar: [Home Experience Projects Arcade] [empty slot] [GitHub LinkedIn Email]
    hud.innerHTML = `
        <div class="bar">
            <div class="group" role="navigation" aria-label="Site">${SLOTS.map((s, i) =>
                `<a class="slot" href="${PAGES[s.page]}" data-nav="${s.page}" data-label="${s.label}" aria-label="${s.label}"` +
                `${s.page === here ? ' aria-current="page"' : ""}><span class="key" aria-hidden="true">${i + 1}</span>${s.icon}</a>`).join("")}
            </div>
            <span class="slot empty divider" aria-hidden="true"></span>
            <div class="group connect">
                <p class="connect-title">Let's connect!</p>${SOCIALS.map(s =>
                `<a class="slot" href="${s.href}"${s.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} data-label="${s.label}" aria-label="${s.label}">${s.icon}</a>`).join("")}
            </div>
        </div>`;
    document.body.appendChild(hud);

    // Phones: press and hold a slot to see its name; slide the finger along the bar and the name
    // follows. Letting go after that doesn't open anything; a quick tap still does.
    let holdTimer = null, peeking = null, held = false, swallowClick = false;
    const slotAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest(".hud a.slot"); };
    const peek = slot => {
        if (slot === peeking) return;
        if (peeking) peeking.classList.remove("peek");
        peeking = slot;
        if (slot) slot.classList.add("peek");
    };
    const endHold = () => {
        clearTimeout(holdTimer); holdTimer = null;
        if (held) {                         // that press was for looking, not for going
            swallowClick = true;
            setTimeout(() => { swallowClick = false; }, 400);   // only the click right after it
        }
        held = false; peek(null);
    };
    hud.addEventListener("pointerdown", e => {
        if (e.pointerType !== "touch") return;
        swallowClick = false;
        const start = { x: e.clientX, y: e.clientY };
        holdTimer = setTimeout(() => { held = true; peek(slotAt(start.x, start.y)); }, 350);
    });
    hud.addEventListener("pointermove", e => {
        if (e.pointerType !== "touch" || (!held && !holdTimer)) return;
        if (!held) { clearTimeout(holdTimer); holdTimer = null; held = true; }  // sliding counts as holding
        peek(slotAt(e.clientX, e.clientY));
    });
    ["pointerup", "pointercancel"].forEach(ev => hud.addEventListener(ev, e => { if (e.pointerType === "touch") endHold(); }));
    hud.addEventListener("contextmenu", e => e.preventDefault());   // no "open link" menu on long press
    hud.addEventListener("click", e => {
        if (swallowClick) { swallowClick = false; e.preventDefault(); e.stopPropagation(); }
    }, true);

    hud.addEventListener("click", e => {
        const a = e.target.closest("a[data-nav]");
        if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        if (a.dataset.nav !== here) goTo(a.dataset.nav);
    });
    // Number keys 1-4 jump to a slot, like a game hotbar
    addEventListener("keydown", e => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.target.isContentEditable || /^(input|textarea|select)$/i.test(e.target.tagName)) return;
        const slot = SLOTS[Number(e.key) - 1];
        if (slot && slot.page !== here) goTo(slot.page);
    });
})();

/* ---------- Arriving from Home: the ground keeps rising to the top of the screen ---------- */
// This page opens scrolled so its own grass strip is at the very top. In browsers with View Transitions
// the home page slides up by `groundY` (its grass line) while this page rises from `groundY` below, so the
// two grass lines stay lined up all the way to the top. Other browsers get a rise-in instead.
(() => {
    let from = null, groundY = 0;
    try {
        from = sessionStorage.getItem("enter"); groundY = Number(sessionStorage.getItem("groundY")) || 0;
        sessionStorage.removeItem("enter"); sessionStorage.removeItem("groundY");
    } catch (e) {}
    const ground = document.querySelector(".hero .ground");
    const arriving = from === "down" && ground && !document.querySelector(".home-scene");
    if (arriving) {
        const top = ground.getBoundingClientRect().top + scrollY;
        document.body.style.minHeight = (top + innerHeight) + "px";  // room to scroll even before content loads
        scrollTo({ top, behavior: "instant" });
        document.body.classList.add("arrived");                       // cards appear in place, no pop mid-slide
    }
    root.classList.remove("entering");                                // lined up: show the page (see the <head> script)
    if (!("onpagereveal" in window)) { if (arriving) document.body.classList.add("rising"); return; }
    addEventListener("pagereveal", e => {
        if (!e.viewTransition) { if (arriving) document.body.classList.add("rising"); return; }
        if (!arriving) {                    // only Home -> page slides; others switch normally
            e.viewTransition.ready.catch(() => {});   // skipping rejects this promise; that's expected
            e.viewTransition.skipTransition();
            return;
        }
        root.dataset.vt = "descend";
        root.style.setProperty("--lift", groundY + "px");
        e.viewTransition.finished.finally(() => { delete root.dataset.vt; });
    }, { once: true });
})();

/* ---------- Home intro: start high in the sky, then slowly pan down to the ground ---------- */
(() => {
    const world = $("world");
    if (!world) return;
    // Lets Ashley know the ground is in view (see below)
    const landedNow = () => {
        if (world.dataset.landed) return;
        world.dataset.landed = "1";
        document.dispatchEvent(new Event("scene-landed"));
    };
    let navType = "navigate", fromSite = false;
    try { navType = performance.getEntriesByType("navigation")[0].type; } catch (e) {}
    try { fromSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
    // Plays on a fresh visit or a reload; skipped when moving between this site's pages
    if (REDUCE_MOTION || navType === "back_forward" || (fromSite && navType !== "reload")) {
        world.classList.add("instant", "landed");
        landedNow();
        return;
    }
    let done = false;
    world.addEventListener("transitionend", e => { if (e.target === world) { done = true; landedNow(); } });
    setTimeout(landedNow, 6000);  // in case the transition event doesn't fire
    const skip = () => {
        if (done) return;
        // Jump from wherever the camera is to the ground, quickly
        const now = getComputedStyle(world).transform;
        world.classList.add("instant");
        world.style.transform = now;
        void world.offsetHeight;
        world.classList.remove("instant");
        world.classList.add("fast", "landed");
        world.style.transform = "";
    };
    setTimeout(() => world.classList.add("landed"), 700);  // a moment in the sky first
    // Any click, scroll, key or touch skips ahead
    ["pointerdown", "wheel", "keydown", "touchstart"].forEach(ev =>
        addEventListener(ev, skip, { once: true, passive: true }));
})();

/* ---------- Home: Ashley walks in, says hi, then walks with the arrow keys or A / D ---------- */
// Once the ground is in view she walks from the center a little to the left, a speech bubble
// pops up beside her and "Hi, I'm Ashley!" types out. After that the keys move her.
// Each step cycles walk 1 -> stand -> walk 2 -> stand; when stopped she faces forward.
(() => {
    const el = $("walker"), bubble = $("bubble");
    if (!el || !bubble) return;
    const img = el.querySelector("img");
    const typed = $("bubble-text");
    const clickMe = $("click-me"), more = $("bubble-more"), moreText = $("bubble-more-text");
    const scene = document.querySelector(".home-scene");
    // Which set of drawings to use is set in season.js
    const FRAMES = SEASON === "winter" ? {
        front: "images/winter/front.png",
        left: ["images/winter/walk-left-1.png", "images/winter/stand-left.png", "images/winter/walk-left-2.png", "images/winter/stand-left.png"],
        right: ["images/winter/walk-right-1.png", "images/winter/stand-right.png", "images/winter/walk-right-2.png", "images/winter/stand-right.png"]
    } : {
        front: "images/avatar-full_body.png",
        left: ["images/walk-left-1.png", "images/stand-left_1.png", "images/walk-left-2.png", "images/stand-left_1.png"],
        right: ["images/walk-right-1.png", "images/stand-right_1.png", "images/walk-right-2.png", "images/stand-right_1.png"]
    };
    img.src = FRAMES.front;
    [FRAMES.front, ...FRAMES.left, ...FRAMES.right].forEach(src => { new Image().src = src; });  // preload: no flicker

    // The bubble's tail: a little pixel wedge pointing at her (o = outline, p = bubble paper)
    const TAIL = ["......oo", "....oopp", "..oopppp", "oopppppp", "..oooooo"];
    let rects = "";
    TAIL.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") rects += `<rect class="${c}" x="${x}" y="${y}" width="1" height="1"/>`; }));
    bubble.insertAdjacentHTML("afterbegin", `<svg class="tail" viewBox="0 0 8 5" width="32" height="20" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`);

    const SPEED = 160, STEP_MS = 140;  // walking: pixels per second, and time per frame
    const show = src => { if (img.getAttribute("src") !== src) img.setAttribute("src", src); };
    const width = () => el.parentElement.clientWidth;
    const range = () => Math.max(0, width() - el.offsetWidth);  // keeps her in the window

    let x = range() / 2;              // starts in the center
    let mode = "waiting";             // waiting -> intro (walking in, talking) -> player (keys move her)
    let autoTarget = null, onArrive = null;
    const held = { left: false, right: false };

    // Where she stops: she and the bubble centered together. On narrow screens (no room beside her,
    // so the bubble goes above her head) she just walks a little to the left.
    const W = () => el.offsetWidth;
    const besideOffset = () => W() * 0.8 + 28;   // her right edge + the tail
    const fitsBeside = () => besideOffset() + bubble.offsetWidth + 16 <= width();
    const restingSpot = () => fitsBeside()
        ? Math.min(range(), Math.max(0, (width() - (besideOffset() + bubble.offsetWidth)) / 2 - W() * 0.2))
        : range() * 0.35;

    function placeBubble() {
        if (bubble.hidden) return;
        const bw = bubble.offsetWidth, vw = width();
        const right = x + besideOffset(), left = x + W() * 0.2 - 28 - bw;
        // Beside her on the right; if there's no room, on her left; if neither fits, above her head
        const side = right + bw <= vw - 8 ? "right" : left >= 8 ? "left" : "above";
        bubble.classList.toggle("flip", side === "left");
        bubble.classList.toggle("above", side === "above");
        const pos = side === "right" ? right : side === "left" ? left : x + W() / 2 - bw / 2;
        bubble.style.left = Math.round(Math.min(vw - 8 - bw, Math.max(8, pos))) + "px";
    }

    // Types `text` into `target` one letter at a time, pausing a little after commas and sentences
    function typeOut(target, text, perLetter, done) {
        let i = 0;
        const next = () => {
            target.textContent = text.slice(0, i);
            if (i >= text.length) { done(); return; }
            const c = text[i - 1] || "", after = text[i] || "";
            i++;
            const pause = c === "," ? perLetter * 3.5 : /[.!?]/.test(c) && /\s/.test(after) ? perLetter * 7 : perLetter;
            setTimeout(next, pause);
        };
        next();
    }

    function say(text, done) {
        bubble.hidden = false;
        bubble.classList.add("pop");
        setTimeout(() => typeOut(typed, text, 75, done), 250);
    }

    // After she's said hi, "Click!" flashes over her head. Clicking it (or her) keeps the greeting
    // and types more about me underneath it, in a wider bubble.
    let told = false;
    function tellMore() {
        if (told || mode !== "player") return;
        told = true;
        clickMe.hidden = true;
        more.hidden = false;
        bubble.classList.add("expanded");
        const text = moreText.dataset.text;
        if (REDUCE_MOTION) { moreText.textContent = text; return; }
        bubble.classList.add("typing-more");
        typeOut(moreText, text, 28, () => bubble.classList.remove("typing-more"));
    }
    // One little hop each time she's clicked (the animation is in style.css)
    function hop() {
        if (mode !== "player") return;
        el.classList.remove("hop");
        void el.offsetWidth;          // so a click mid-hop starts a new one
        el.classList.add("hop");
    }
    clickMe.addEventListener("pointerdown", e => { e.stopPropagation(); if (e.button === 0) hop(); });
    clickMe.addEventListener("click", e => { e.stopPropagation(); if (!e.detail) hop(); tellMore(); });   // no detail: pressed with the keyboard

    function startIntro() {
        if (mode !== "waiting") return;
        mode = "intro";
        const greeting = typed.dataset.text;
        if (REDUCE_MOTION) {          // no walking or typing: just be there, saying hi
            bubble.hidden = false; typed.textContent = greeting;
            x = restingSpot();
            bubble.classList.add("done", "show-hint"); mode = "player"; clickMe.hidden = false; return;
        }
        // Measure the bubble with the full text so she stops in the right place
        typed.textContent = greeting; bubble.hidden = false;
        const target = restingSpot();
        typed.textContent = ""; bubble.hidden = true;
        setTimeout(() => {
            autoTarget = target;
            onArrive = () => say(greeting, () => {
                bubble.classList.add("done");
                setTimeout(() => { bubble.classList.add("show-hint"); if (!told) clickMe.hidden = false; }, 400);
                mode = "player";      // now the keys work
            });
        }, 400);
    }
    if ($("world").dataset.landed) startIntro();
    else document.addEventListener("scene-landed", startIntro, { once: true });

    const KEYS = { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
    addEventListener("keydown", e => {
        const dir = KEYS[e.code];
        if (!dir || e.ctrlKey || e.metaKey || e.altKey || /^(input|textarea|select)$/i.test(e.target.tagName)) return;
        e.preventDefault();               // arrow keys walk instead of scrolling the page
        if (mode === "player") held[dir] = true;
    });
    addEventListener("keyup", e => { const dir = KEYS[e.code]; if (dir) held[dir] = false; });
    addEventListener("blur", () => { held.left = held.right = false; });

    // Is the mouse over her? (She doesn't take clicks, so this checks the position)
    let mouse = null;
    addEventListener("pointermove", e => { mouse = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null; }, { passive: true });
    document.addEventListener("pointerleave", () => { mouse = null; });
    const onAvatar = (px, py) => {      // the figure fills roughly the middle of the image
        const r = el.getBoundingClientRect();
        return px > r.left + r.width * .24 && px < r.right - r.width * .22 &&
               py > r.top + r.height * .12 && py < r.bottom - r.height * .06;
    };
    const overAvatar = () => !!mouse && onAvatar(mouse.x, mouse.y);
    // Clicking (or tapping) her makes her hop, right as the button goes down so it feels instant.
    // The first click also tells more, once she's said hi.
    scene.addEventListener("pointerdown", e => { if (e.button === 0 && onAvatar(e.clientX, e.clientY)) hop(); });
    scene.addEventListener("click", e => { if (onAvatar(e.clientX, e.clientY)) tellMore(); });

    // Her cockatiel. It flies in after her, lands beside her, then walks a step behind at her pace; if it
    // ever falls too far back it flies to catch up. It never walks in front of her: when she
    // heads toward it, it waits for her to pass, then follows.
    const pet = { el: $("pet"), x: null, y: 130, mode: "fly", speed: 220, face: 1, clock: 0, look: 0 };   // x is its middle
    const PET = { idle: [0, 1, 2], walk: [3, 4, 5, 6, 7, 8], fly: [9, 10, 11, 12, 13, 14], walkSpeed: SPEED, flySpeed: 300 };

    // Click the bird and it shows a random feeling over its head (never the same one twice in a row)
    // `face` is the row of cockatiel.png to use (0 is the usual face). Rays, "!" and "zZ" are the ones from the bird's drawing.
    const RAYS = ["#e6b422", ".....#..", ".....##.", "##....#.", ".###...#", "...#....", "........", "####...."];
    const EMOTES = {
        happy: { face: 1, icon: RAYS },
        sleepy: { face: 2, icon: ["#6f8ecb", "....######", ".......##.", "......##..", "####.##...", "..#.######", ".#........", "####......"] },
        surprised: { face: 3, icon: ["#d14c3c", "###", "###", "###", "###", "###", "###", "...", "###", "###"] },
        grumpy: { face: 4, icon: ["#d14c3c", "..#..#..", "..#..#..", "##....##", "........", "........", "##....##", "..#..#..", "..#..#.."] },
        singing: { face: 5, icon: RAYS },
        curious: { face: 6, icon: ["#6f8ecb", ".####.", "##..##", "....##", "...##.", "..##..", "..##..", "......", "..##..", "..##.."] }
    };
    const emoteSvg = ([color, ...rows]) => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" style="--w:${rows[0].length}" fill="${color}" shape-rendering="crispEdges">` +
        rows.map((row, y) => [...row].map((c, x) => c === "#" ? `<rect x="${x}" y="${y}" width="1" height="1"/>` : "").join("")).join("") + "</svg>";
    pet.emote = document.createElement("div");
    pet.emote.className = "emote";
    pet.emote.setAttribute("aria-hidden", "true");
    pet.el.after(pet.emote);
    const behindHer = () => Math.abs(pet.x - x - W() / 2) < W() * 0.2;    // hidden behind her: that click is for her
    pet.el.addEventListener("pointerdown", e => { if (!behindHer()) e.stopPropagation(); });   // she doesn't hop for the bird's clicks
    pet.el.addEventListener("click", e => {
        if (behindHer()) return;
        e.stopPropagation();
        const names = Object.keys(EMOTES).filter(n => n !== pet.feeling);
        pet.feeling = names[Math.floor(Math.random() * names.length)];
        pet.emote.dataset.feeling = pet.feeling;
        pet.emote.innerHTML = emoteSvg(EMOTES[pet.feeling].icon);     // a new picture restarts the pop
        pet.clock = 0;                                               // stops preening to look at you
        pet.look = EMOTES[pet.feeling].face;
        clearTimeout(pet.emoteTimer);
        pet.emoteTimer = setTimeout(() => { pet.emote.innerHTML = ""; pet.look = 0; }, 1200);
    });

    // Standing around for a while, it preens: [frame, seconds]. It looks round, tucks its head into its
    // feathers and nibbles, tidies its chest, then gives itself a little shake.
    const nibble = (a, b, times) => Array.from({ length: times * 2 }, (_, i) => [i % 2 ? b : a, 0.13]);
    const PREEN = [[15, 0.45], ...nibble(16, 17, 5), [15, 0.35], ...nibble(16, 17, 4), [18, 0.4], ...nibble(19, 18, 5), [18, 0.3]];
    const PREEN_TIME = PREEN.reduce((sum, [, s]) => sum + s, 0), SHAKE_TIME = 0.45;
    const PREEN_AFTER = 7, PREEN_EVERY = 18;    // seconds standing before the first time, and from one time to the next
    function preening(t) {
        t = t % PREEN_EVERY - PREEN_AFTER;
        if (t < 0 || t >= PREEN_TIME + SHAKE_TIME) return null;
        if (t >= PREEN_TIME) return { frame: 0, shake: Math.floor(t / 0.05) % 2 ? 2 : -2 };
        for (const [frame, s] of PREEN) { if (t < s) return { frame, shake: 0 }; t -= s; }
        return null;
    }

    function movePet(dt) {
        if (mode === "waiting") return;
        if (pet.x === null) pet.x = width() + 60;              // comes in from the right, behind her
        const her = x + W() / 2, gap = W() * 0.34;      // standing right beside her
        const half = pet.el.offsetWidth / 2, fits = v => v >= half - 8 && v <= width() - half + 8;
        const near = pet.x <= her ? -1 : 1;                   // the side of her it's on now
        const heading = walking === "left" ? -1 : walking === "right" ? 1 : 0;
        let side = heading ? -heading : near;                // walking: its place is behind her
        if (!heading && !fits(her + side * gap)) side = -side;   // no room at the edge of the screen: go around
        const goal = her + side * gap;
        if (REDUCE_MOTION) { pet.x = goal; pet.y = 0; pet.mode = "idle"; pet.face = -side; }
        const away = goal - pet.x, dist = Math.abs(away);
        const was = pet.mode;
        const wait = heading && away * heading <= 0;         // she hasn't gone past it yet
        if (pet.mode === "fly") {
            if (dist < 2 && pet.y < 2) pet.mode = "idle";
        } else if (wait) pet.mode = "idle";
        else if (dist > 130) pet.mode = "fly";
        else if (pet.mode === "idle") {
            // Sets off a moment after she does (or once she walks past), then keeps her pace
            if (dist > (walking ? 18 : 3)) pet.mode = "walk";
        } else if (dist < 2) pet.mode = "idle";
        if (pet.mode !== was) { pet.clock = 0; pet.speed = 60; }
        pet.clock += dt;

        if (pet.mode !== "idle") {
            // Flying: picks up speed after take-off, then slows down as it comes in to land
            pet.speed = Math.min(pet.speed + 500 * dt, PET.flySpeed, Math.max(80, dist * 2.6));
            const step = Math.min(dist, (pet.mode === "fly" ? pet.speed : PET.walkSpeed) * dt);
            pet.x += Math.sign(away) * step;
            if (dist > 2) pet.face = Math.sign(away);
        } else pet.face = -near;                              // looks toward her
        // An easy curve up and back down, rather than straight lines
        const height = pet.mode === "fly" ? Math.min(100, Math.max(0, dist - 12) * 0.6) : 0;
        pet.y += (height - pet.y) * (1 - Math.exp(-6 * dt));
        if (pet.y < 0.5) pet.y = 0;

        const idleAt = pet.clock % 5;                         // standing: glances around now and then
        const preen = pet.mode === "idle" && !pet.look && !REDUCE_MOTION ? preening(pet.clock) : null;
        const f = preen ? preen.frame : pet.mode === "fly" ? PET.fly[Math.floor(pet.clock / 0.06) % PET.fly.length]
            : pet.mode === "walk" ? PET.walk[Math.floor(pet.clock / 0.07) % PET.walk.length]
            : PET.idle[idleAt < 2.5 || pet.look || REDUCE_MOTION ? 0 : idleAt < 3 ? 1 : idleAt < 4.5 ? 2 : 1];
        pet.el.style.backgroundPosition = `${f / 19 * 100}% ${pet.look / 6 * 100}%`;   // 20 frames across, 7 faces down
        pet.el.style.transform = `translate(${Math.round(pet.x - half) + (preen ? preen.shake : 0)}px, ${-Math.round(pet.y)}px) scaleX(${pet.face})`;
        // The icon sits beside the crest, on the side away from her; the rays point outward either way
        pet.emote.style.transform = `translate(${Math.round(pet.x - half - pet.face * half * 0.65)}px, ${-Math.round(pet.y)}px)` +
            (EMOTES[pet.feeling]?.icon === RAYS ? ` scaleX(${pet.face})` : "");
    }

    let walking = null, frame = 0, frameAt = 0, last = 0;
    function tick(t) {
        const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
        last = t;
        let dir = null;
        if (autoTarget !== null) {
            if (Math.abs(autoTarget - x) <= Math.max(1, SPEED * dt)) {
                x = autoTarget; autoTarget = null;
                const cb = onArrive; onArrive = null; if (cb) cb();
            } else dir = autoTarget < x ? "left" : "right";
        } else if (mode === "player" && held.left !== held.right) {
            dir = held.left ? "left" : "right";
        }
        if (dir) {
            if (dir !== walking) { walking = dir; frame = 0; frameAt = t; }   // start a fresh step
            else if (t - frameAt >= STEP_MS) { frame = (frame + 1) % 4; frameAt = t; }
            x += (dir === "left" ? -1 : 1) * SPEED * dt;
            show(FRAMES[dir][frame]);
        } else {
            walking = null;
            show(FRAMES.front);
        }
        x = Math.min(range(), Math.max(0, x));
        el.style.transform = `translateX(${Math.round(x)}px)`;
        placeBubble();
        movePet(dt);
        const hovering = overAvatar();
        scene.style.cursor = hovering && mode === "player" ? "pointer" : "";  // she's clickable
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
})();
